import { attr } from "@whitebox/core";

export class MyButton extends HTMLElement {
  @attr("count")
  accessor count: string | null = "test";
}
