export default class Costume {
  public name: string;
  public url: string;
  public img: HTMLImageElement;
  public isBitmap: boolean;
  public resolution: 2 | 1;
  public center: { x: number; y: number };

  public constructor(
    name: string,
    url: string,
    options: { x?: number; y?: number; resolution?: 1 | 2 } = {}
  ) {
    const { x = 0, y = 0, resolution } = options;

    this.name = name;
    this.url = url;

    this.img = new Image();
    this.img.crossOrigin = "Anonymous";
    this.img.src = this.url;

    // TODO: this is super janky, but fixing this fully requires restructuring costume loading
    this.isBitmap = !this.url.match(/\.svg/);
    // Use provided resolution, or default based on file type
    this.resolution = resolution ?? (this.isBitmap ? 2 : 1);

    this.center = { x, y };
  }

  public get width(): number {
    return this.img.naturalWidth;
  }

  public get height(): number {
    return this.img.naturalHeight;
  }
}
