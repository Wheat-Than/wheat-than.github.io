declare module 'occt-import-js' {
  export interface OcctMeshData {
    name?: string;
    color?: [number, number, number];
    attributes: {
      position: { array: number[] };
      normal?: { array: number[] };
    };
    index: { array: number[] };
  }

  export interface OcctImportResult {
    success: boolean;
    meshes: OcctMeshData[];
    root?: unknown;
  }

  export interface OcctModule {
    ReadStepFile(buffer: Uint8Array, params?: unknown): OcctImportResult;
    ReadIgesFile(buffer: Uint8Array, params?: unknown): OcctImportResult;
    ReadBrepFile(buffer: Uint8Array, params?: unknown): OcctImportResult;
  }

  export default function occtimportjs(options?: {
    locateFile?: (path: string) => string;
  }): Promise<OcctModule>;
}