// @ts-expect-error virtual module
import { customElement } from "other-library";

@customElement("my-button")
class MyButton extends HTMLElement {}
