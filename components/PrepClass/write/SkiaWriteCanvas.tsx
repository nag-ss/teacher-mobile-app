import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import {
  Canvas,
  Path,
  Picture,
  Skia,
  PaintStyle,
  StrokeCap,
  StrokeJoin,
} from '@shopify/react-native-skia';
import {
  Gesture,
  GestureDetector,
  PointerType,
} from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';
import {
  eraseStrokesAtPoint,
  pushUndoState,
  undoStroke,
} from './notesOperation';

type Point = { x: number; y: number };
type Stroke = Point[];
type DrawPath = ReturnType<typeof Skia.Path.Make>;

type SkiaWriteCanvasProps = {
  eraserEnabled?: boolean;
  onHasInkChange?: (hasInk: boolean) => void;
  onCanUndoChange?: (canUndo: boolean) => void;
};

export type SkiaWriteCanvasRef = {
  clearAll: () => void;
  undo: () => void;
};

const strokePaint = Skia.Paint();
strokePaint.setColor(Skia.Color('#222222'));
strokePaint.setStyle(PaintStyle.Stroke);
strokePaint.setStrokeWidth(2);
strokePaint.setStrokeCap(StrokeCap.Round);
strokePaint.setStrokeJoin(StrokeJoin.Round);
strokePaint.setAntiAlias(true);

const makeEmptyPicture = (width: number, height: number) => {
  const recorder = Skia.PictureRecorder();
  const safeWidth = Math.max(width, 1);
  const safeHeight = Math.max(height, 1);
  recorder.beginRecording(Skia.XYWHRect(0, 0, safeWidth, safeHeight));
  return recorder.finishRecordingAsPicture();
};

const pointsToPath = (points: Stroke): DrawPath => {
  const path = Skia.Path.Make();
  if (points.length === 0) return path;
  path.moveTo(points[0].x, points[0].y);
  if (points.length === 1) {
    path.lineTo(points[0].x + 0.1, points[0].y + 0.1);
    return path;
  }
  if (points.length === 2) {
    path.lineTo(points[1].x, points[1].y);
    return path;
  }
  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    path.quadTo(points[i].x, points[i].y, midX, midY);
  }
  path.lineTo(points[points.length - 1].x, points[points.length - 1].y);
  return path;
};

const SkiaWriteCanvas = forwardRef<SkiaWriteCanvasRef, SkiaWriteCanvasProps>(
  function SkiaWriteCanvas(
    { eraserEnabled = false, onHasInkChange, onCanUndoChange },
    ref
  ) {
    const [size, setSize] = useState({ width: 1, height: 1 });
    const sizeRef = useRef(size);
    const onHasInkChangeRef = useRef(onHasInkChange);
    const onCanUndoChangeRef = useRef(onCanUndoChange);
    onHasInkChangeRef.current = onHasInkChange;
    onCanUndoChangeRef.current = onCanUndoChange;

    const strokesRef = useRef<Stroke[]>([]);
    const strokePathsRef = useRef<DrawPath[]>([]);
    const undoStackRef = useRef<Stroke[][]>([]);
    const currentStrokeRef = useRef<Stroke>([]);
    const currentPathRef = useRef<DrawPath | null>(null);
    const isDrawingRef = useRef(false);
    const isErasingSessionRef = useRef(false);
    const ERASER_RADIUS = 10;

    const committedPicture = useSharedValue(makeEmptyPicture(1, 1));
    const activePath = useSharedValue<DrawPath>(Skia.Path.Make());

    const notifyInkChange = () => {
      onHasInkChangeRef.current?.(strokesRef.current.length > 0);
    };

    const notifyCanUndoChange = () => {
      onCanUndoChangeRef.current?.(undoStackRef.current.length > 0);
    };

    const rebuildPicture = () => {
      const { width, height } = sizeRef.current;
      if (width <= 0 || height <= 0) {
        committedPicture.value = makeEmptyPicture(1, 1);
        return;
      }
      const recorder = Skia.PictureRecorder();
      const skCanvas = recorder.beginRecording(
        Skia.XYWHRect(0, 0, width, height)
      );
      for (const path of strokePathsRef.current) {
        skCanvas.drawPath(path, strokePaint);
      }
      committedPicture.value = recorder.finishRecordingAsPicture();
    };

    useEffect(() => {
      sizeRef.current = size;
      rebuildPicture();
    }, [size]);

    const eraseAtPoint = (x: number, y: number) => {
      if (!isErasingSessionRef.current) {
        pushUndoState(strokesRef, undoStackRef);
        isErasingSessionRef.current = true;
        notifyCanUndoChange();
      }
      const next = eraseStrokesAtPoint(strokesRef.current, x, y, ERASER_RADIUS);
      const changed =
        next.length !== strokesRef.current.length ||
        next.some((s, i) => s.length !== strokesRef.current[i]?.length);
      if (changed) {
        strokesRef.current = next;
        strokePathsRef.current = next.map(pointsToPath);
        if (next.length === 0) {
          undoStackRef.current = [];
          notifyCanUndoChange();
        }
        rebuildPicture();
        notifyInkChange();
      }
    };

    const startStroke = (x: number, y: number) => {
      const path = Skia.Path.Make();
      path.moveTo(x, y);
      currentPathRef.current = path;
      currentStrokeRef.current = [{ x, y }];
      isDrawingRef.current = true;
      activePath.value = path.copy();
      onHasInkChangeRef.current?.(true);
    };

    const addPointToStroke = (x: number, y: number) => {
      if (!currentPathRef.current) return;
      const pts = currentStrokeRef.current;
      pts.push({ x, y });

      if (pts.length >= 2) {
        const prev = pts[pts.length - 2];
        const midX = (prev.x + x) / 2;
        const midY = (prev.y + y) / 2;
        currentPathRef.current.quadTo(prev.x, prev.y, midX, midY);
      } else {
        currentPathRef.current.lineTo(x, y);
      }

      activePath.value = currentPathRef.current.copy();
    };

    const finishStroke = () => {
      if (currentStrokeRef.current.length && currentPathRef.current) {
        const pts = currentStrokeRef.current;
        if (pts.length >= 2) {
          currentPathRef.current.lineTo(
            pts[pts.length - 1].x,
            pts[pts.length - 1].y
          );
        }
        pushUndoState(strokesRef, undoStackRef);
        strokesRef.current.push([...currentStrokeRef.current]);
        strokePathsRef.current.push(currentPathRef.current);
      }

      currentStrokeRef.current = [];
      currentPathRef.current = null;
      isDrawingRef.current = false;

      rebuildPicture();
      activePath.value = Skia.Path.Make();
      notifyInkChange();
      notifyCanUndoChange();
    };

    useImperativeHandle(ref, () => ({
      clearAll: () => {
        strokesRef.current = [];
        strokePathsRef.current = [];
        undoStackRef.current = [];
        currentStrokeRef.current = [];
        currentPathRef.current = null;
        isDrawingRef.current = false;
        isErasingSessionRef.current = false;
        activePath.value = Skia.Path.Make();
        rebuildPicture();
        notifyInkChange();
        notifyCanUndoChange();
      },
      undo: () => {
        if (!undoStroke(strokesRef, undoStackRef)) return;
        strokePathsRef.current = strokesRef.current.map(pointsToPath);
        activePath.value = Skia.Path.Make();
        isDrawingRef.current = false;
        rebuildPicture();
        notifyInkChange();
        notifyCanUndoChange();
      },
    }));

    const panGesture = useMemo(
      () =>
        Gesture.Pan()
          .runOnJS(true)
          .minDistance(0)
          .onBegin((e) => {
            if (e.pointerType !== PointerType.STYLUS) return;
            eraserEnabled ? eraseAtPoint(e.x, e.y) : startStroke(e.x, e.y);
          })
          .onUpdate((e) => {
            if (e.pointerType !== PointerType.STYLUS) return;
            eraserEnabled
              ? eraseAtPoint(e.x, e.y)
              : addPointToStroke(e.x, e.y);
          })
          .onFinalize(() => {
            if (eraserEnabled) {
              isErasingSessionRef.current = false;
              return;
            }
            if (isDrawingRef.current) finishStroke();
          }),
      [eraserEnabled]
    );

    const onLayout = (event: LayoutChangeEvent) => {
      const { width, height } = event.nativeEvent.layout;
      if (
        Math.round(width) === Math.round(sizeRef.current.width) &&
        Math.round(height) === Math.round(sizeRef.current.height)
      ) {
        return;
      }
      setSize({ width, height });
    };

    return (
      <GestureDetector gesture={panGesture}>
        <View style={styles.canvasTouchLayer} onLayout={onLayout}>
          <Canvas style={styles.canvas}>
            <Picture picture={committedPicture} />
            <Path
              path={activePath}
              color="#222"
              style="stroke"
              strokeWidth={2}
              strokeCap="round"
              strokeJoin="round"
            />
          </Canvas>
        </View>
      </GestureDetector>
    );
  }
);

export default SkiaWriteCanvas;

const styles = StyleSheet.create({
  canvas: { flex: 1 },
  canvasTouchLayer: { flex: 1, alignSelf: 'stretch', width: '100%' },
});
