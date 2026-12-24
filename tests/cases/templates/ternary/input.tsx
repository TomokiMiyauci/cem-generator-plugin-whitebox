import { template } from "@whitebox/react";

// eslint-disable-next-line no-constant-condition
@template(() => (true ? <slot name="primary" /> : <slot name="secondary" />))
class MyButton extends HTMLElement {}
