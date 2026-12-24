import { attr } from "@whitebox/core";

const name = "ref-count";

export class MyButton extends HTMLElement {
  @attr(name)
  accessor count: string | null = "test";
}
