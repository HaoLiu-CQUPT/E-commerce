declare module 'mockjs' {
  interface MockjsRandom {
    integer: (min?: number, max?: number) => number;
    float: (min?: number, max?: number, dmin?: number, dmax?: number) => number;
    word: (min?: number, max?: number) => string;
    paragraph: (min?: number, max?: number) => string;
    pick: <T>(arr: T[]) => T;
  }

  interface MockjsStatic {
    Random: MockjsRandom;
  }

  const Mock: MockjsStatic;
  export default Mock;
}


