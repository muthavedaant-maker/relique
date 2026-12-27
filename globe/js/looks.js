// The look of each dig: sky (top, middle, horizon), sun, haze, land, sea and ground colours.
// Every scene on the page is coloured from the look in use, so changing one entry restyles everything.
export const LOOKS = {
  india:   { top: '#1d5470', mid: '#e58f7b', low: '#ffd9a1', sun: '#fff3cf', haze: '#ffc79a', lit: '#f2b07a', shade: '#8b4b5c', leaf: '#5f7f6b', sea: '#2f7f92', shoal: '#8fd0c0', mark: '#fff0dc', g1: '#b9606a', g2: '#6d3a55', g3: '#2c1c35', hot: '#fff1b8', sunAt: [.23, .6] },
  america: { top: '#2f7fa8', mid: '#93cbd0', low: '#fbe7c0', sun: '#fffbe6', haze: '#cfe5d8', lit: '#e2a468', shade: '#7a4f4f', leaf: '#4f8a6d', sea: '#2a78a0', shoal: '#93d3cf', mark: '#f7f3e6', g1: '#c37a56', g2: '#7a4344', g3: '#2f2233', hot: '#ffe9a6', sunAt: [-.24, .66] },
  mexico:  { top: '#7d2a4d', mid: '#ea6a50', low: '#ffc873', sun: '#fff0bd', haze: '#ff9f6b', lit: '#f0a35a', shade: '#87344b', leaf: '#5d7a4e', sea: '#2c6f86', shoal: '#6fc2b4', mark: '#ffe6bd', g1: '#b8414c', g2: '#6d2544', g3: '#2b132c', hot: '#ffe08a', sunAt: [.26, .5] },
  china:   { top: '#2b6a72', mid: '#8fbfae', low: '#f3ead0', sun: '#fff9ea', haze: '#cfdfcb', lit: '#b9c78a', shade: '#48695f', leaf: '#3f7560', sea: '#3b8790', shoal: '#a5d8c8', mark: '#fff6e4', g1: '#6f9a86', g2: '#386360', g3: '#152f38', hot: '#fff0b0', sunAt: [-.2, .56] },
  arab:    { top: '#14233f', mid: '#3d6386', low: '#efb98d', sun: '#fff6e0', haze: '#c39a90', lit: '#dca878', shade: '#5a4766', leaf: '#4f7a70', sea: '#1f4f74', shoal: '#6aa9b8', mark: '#ffe3bf', g1: '#8a6070', g2: '#473a58', g3: '#141a30', hot: '#ffe6a3', sunAt: [.2, .68] },
  nigeria: { top: '#c4642c', mid: '#f3a548', low: '#ffe7a6', sun: '#fffbe0', haze: '#ffd27d', lit: '#dba047', shade: '#7d4a2c', leaf: '#4d7a3c', sea: '#2f8084', shoal: '#93cfae', mark: '#fff0d2', g1: '#b5692d', g2: '#66402a', g3: '#271d1c', hot: '#fff3b5', sunAt: [-.22, .58] },
  italy:   { top: '#3f6fa6', mid: '#d3a3b0', low: '#ffe2bd', sun: '#fff8e2', haze: '#f2c9bb', lit: '#cdb876', shade: '#6d5a72', leaf: '#4b7462', sea: '#3a79ad', shoal: '#a0d2d4', mark: '#fff6e8', g1: '#a9788a', g2: '#5d4a6b', g3: '#231f3b', hot: '#fff0ae', sunAt: [.24, .55] }
};
