import type { Post } from '@/entities/post';

const GROUP_SIZE = 5;

export interface MosaicTile {
  post: Post;
  isTall: boolean;
}

const tallness = (post: Post) => post.image.height / post.image.width;

export function arrangeMosaic(posts: Post[]): MosaicTile[] {
  const tiles: MosaicTile[] = [];

  for (let start = 0; start < posts.length; start += GROUP_SIZE) {
    const group = posts.slice(start, start + GROUP_SIZE);

    if (group.length < GROUP_SIZE) {
      tiles.push(...group.map((post) => ({ post, isTall: false })));
      continue;
    }

    const tall = group.reduce((best, post) => (tallness(post) > tallness(best) ? post : best));
    const squares = group.filter((post) => post !== tall);
    const isEvenGroup = (start / GROUP_SIZE) % 2 === 0;
    const ordered = isEvenGroup
      ? [...squares.slice(0, 2), tall, ...squares.slice(2)]
      : [tall, ...squares];

    tiles.push(...ordered.map((post) => ({ post, isTall: post === tall })));
  }

  return tiles;
}
