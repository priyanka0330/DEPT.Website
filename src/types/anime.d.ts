declare module 'anime' {
  interface AnimeParams {
    targets?: string | HTMLElement | HTMLElement[];
    duration?: number;
    delay?: number;
    easing?: string;
    opacity?: number | number[];
    translateY?: number | number[];
    translateX?: number | number[];
    scale?: number | number[];
    rotate?: number;
    [key: string]: any;
  }

  interface AnimeInstance {
    play(): void;
    pause(): void;
    restart(): void;
  }

  function anime(params: AnimeParams): AnimeInstance;

  export default anime;
}
