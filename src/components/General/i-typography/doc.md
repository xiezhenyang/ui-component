# Public Typography

This component demonstrates the public typography classes available in
`investment-fe-ui`.

## Usage

Import the typography styles in your application:

### In Less/CSS

#### Direct Import (Single File)

```less
@import 'investment-fe-ui/styles/typography';

.my-title {
  .Headline-H1-Bold(); // Use as Mixin
  color: red;
}
```

#### Global Injection (Recommended for Vite)

Configure `vite.config.ts` to automatically inject the styles into every Less
file. This allows you to use variables and mixins without manual imports.

```ts
// vite.config.ts
export default defineConfig({
  css: {
    preprocessorOptions: {
      less: {
        additionalData: `@import 'investment-fe-ui/styles/typography';`,
      },
    },
  },
});
```

Usage in any `.less` file:

```less
.custom-card {
  // Use variable
  font-weight: @font-weight-bold;

  // Use Mixin (Embeds properties)
  .Body-Standard-Regular();

  // Use Extend (Shared class)
  // Useful for reducing CSS size by grouping selectors
  &:extend(.Headline-H1-Bold);
}
```

Then apply the classes to your elements:

```html
<div class="Display-Large-Bold">Main Title</div>
<div class="Body-Standard-Regular">Regular body text...</div>
```

## Classes Reference

### Display

- `.Display-Large-Bold`
- `.Display-Large-Medium`
- `.Display-Standard-Bold`
- `.Display-Standard-Medium`

### Headline

- `.Headline-H1-Regular / Medium / Bold`
- `.Headline-H2-Regular / Medium / Bold`
- `.Headline-H3-Regular / Medium / Bold`
- `.Headline-H4-Regular / Medium / Bold`
- `.Headline-H5-Regular / Medium / Bold`
- `.Headline-H6-Regular / Medium / Bold`
- `.Headline-H7-Regular / Medium / Bold`

### Body

- `.Body-Large-Regular / Medium / Bold`
- `.Body-Standard-Regular / Medium / Bold`
- `.Body-Small-Regular / Medium / Bold`
- `.Body-XS-Regular / Bold`
- `.Body-XSS-Regular/ Bold`

### Underline

- `.Underline-H7-Medium`
- `.Underline-Large-Medium`
- `.Underline-Standard-Medium`
- `.Underline-Small-Medium`

### Caption

- `.Caption-Regular`
