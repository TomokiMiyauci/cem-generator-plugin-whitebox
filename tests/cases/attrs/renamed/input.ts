import { attr } from "@whitebox/core";

export class MyButton extends HTMLElement {
  @attr("boobar")
  accessor booBar: string | null = null;
}
