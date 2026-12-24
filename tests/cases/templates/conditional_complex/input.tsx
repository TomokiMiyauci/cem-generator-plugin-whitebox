import { template } from "@whitebox/react";

@template(() => {
  //  eslint-disable-next-line no-constant-condition
  if (true) {
    return <slot name="primary" />;
  }

  return <slot name="secondary" />;
})
class MyButton extends HTMLElement {}
