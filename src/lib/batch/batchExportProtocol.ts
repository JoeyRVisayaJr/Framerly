import type { PictureExportFormat } from '../picture/exportFormat'
import type { AdjustmentInput, CropMode } from '../framing/framing'
import type { StoredFrame } from '../storage'
import type { FocalPoint } from '../framing/subjectDetection'

/** One full-resolution render request sent to the Batch Export Worker. */
export interface WorkerRenderRequest {
  id: number
  source: Blob
  frame: StoredFrame
  cropMode?: CropMode
  focalPoint?: FocalPoint
  adjustment?: AdjustmentInput
  format: PictureExportFormat
  /** Preserved raw APP1 EXIF segment from the original Picture, re-injected into JPEG output. */
  exifSegment?: Uint8Array | null
}

/** The Worker's reply: either the encoded Framed Picture or a named failure. */
export type WorkerRenderResponse =
  | { id: number; blob: Blob }
  | { id: number; error: string }
