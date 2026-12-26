/** 14-pixel icons. `#` ink, `o` accent, `.` paper, space transparent. */
export const pixelIcons = {
  music: [
    '    ######    ',
    '  ##......##  ',
    ' #..oo......# ',
    ' #.oo.......# ',
    '#..o...##....#',
    '#.....#..#...#',
    '#....#.oo.#..#',
    '#....#.oo.#..#',
    '#.....#..#...#',
    '#......##..o.#',
    ' #........oo# ',
    ' #.......oo.# ',
    '  ##......##  ',
    '    ######    ',
  ],
  books: [
    '  ########### ',
    ' #ooooooooo#.#',
    ' #ooooooooo#.#',
    ' #oo.....oo#.#',
    ' #ooooooooo#.#',
    ' #oo...oooo#.#',
    ' #ooooooooo#.#',
    ' #ooooooooo#.#',
    ' #ooooooooo#.#',
    ' ###########.#',
    '#...........##',
    '#.#########.# ',
    '#...........# ',
    ' ###########  ',
  ],
  film: [
    '          ### ',
    '      ####oo# ',
    '  ####ooo##.# ',
    '##ooo##....## ',
    '#.##....###   ',
    '##...###      ',
    '##############',
    '#ooo###ooo###o',
    '##############',
    '#............#',
    '#.oooooooooo.#',
    '#............#',
    '#.oooooo.....#',
    '##############',
  ],
  series: [
    '   #      #   ',
    '    #    #    ',
    '     #  #     ',
    '##############',
    '#............#',
    '#.########.#.#',
    '#.#oooooo#...#',
    '#.#o..ooo#.#.#',
    '#.#ooo..o#...#',
    '#.#oooooo#.#.#',
    '#.########...#',
    '#............#',
    '##############',
    ' ##        ## ',
  ],
  games: [
    '  ##########  ',
    ' #..........# ',
    ' #.########.# ',
    ' #.#oooooo#.# ',
    ' #.#o.oo.o#.# ',
    ' #.#oooooo#.# ',
    ' #.########.# ',
    ' #..........# ',
    ' #..#.....o.# ',
    ' #.###..o...# ',
    ' #..#.......# ',
    ' #.....#.#.## ',
    ' #........##  ',
    '  #########   ',
  ],
  folder: [
    '              ',
    ' #####        ',
    '#ooooo#       ',
    '#oooooo###### ',
    '#ooooooooooo# ',
    '#oo###########',
    '#o#..........#',
    '#o#..........#',
    '##..........# ',
    '##..........# ',
    '#..........#  ',
    '#..........#  ',
    '###########   ',
    '              ',
  ],
} as const;

export type PixelIconName = keyof typeof pixelIcons;

/** Joins neighbouring pixels of one kind into row runs to keep the markup small. */
export function pixelPath(icon: PixelIconName, kind: '#' | 'o' | '.'): string {
  return pixelIcons[icon]
    .map((row, y) => {
      let path = '';
      for (let x = 0; x < row.length; x += 1) {
        if (row[x] !== kind) continue;
        const start = x;
        while (row[x + 1] === kind) x += 1;
        path += `M${start} ${y}h${x - start + 1}v1h${start - x - 1}z`;
      }
      return path;
    })
    .join('');
}
