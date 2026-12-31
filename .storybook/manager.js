import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandImage: './icon.svg',
    brandTitle: 'Neeraj Singh Components',
    brandUrl: 'https://neeraj-portfolio.pages.dev',
  },
});
