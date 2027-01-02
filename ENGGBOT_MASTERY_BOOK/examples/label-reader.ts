import { label } from "./label.js";
type Format = (text: string) => string;
function display(text: string, format: Format): void {
  console.log(format(text));
}
display("RAM", label);
display("RAM", text => text.toUpperCase());
