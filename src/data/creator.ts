export interface CreatorLink {
  id: 'x' | 'github' | 'threads' | 'instagram' | 'fiverr';
  label: string;
  handle: string;
  url: string;
  showOnTitle: boolean;
}

export const CREATOR = {
  name: 'Quentin Chih',
  xHandle: '@LOL_40560',
  links: [
    {
      id: 'x',
      label: 'X',
      handle: '@LOL_40560',
      url: 'https://x.com/LOL_40560',
      showOnTitle: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'GitHub',
      url: 'https://github.com/lol40560',
      showOnTitle: true,
    },
    // Optional future links — uncomment to enable:
    // {
    //   id: 'threads',
    //   label: 'Threads',
    //   handle: '@your_threads',
    //   url: 'https://www.threads.net/@your_threads',
    //   showOnTitle: false,
    // },
    // {
    //   id: 'instagram',
    //   label: 'Instagram',
    //   handle: '@your_ig',
    //   url: 'https://www.instagram.com/your_ig/',
    //   showOnTitle: false,
    // },
    // {
    //   id: 'fiverr',
    //   label: 'Fiverr',
    //   handle: 'Fiverr',
    //   url: 'https://www.fiverr.com/your_profile',
    //   showOnTitle: false,
    // },
  ] as CreatorLink[],
};
