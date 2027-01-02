type Props = { name: string };
function Badge(props: Props): string {
  return "Hello " + props.name;
}
function render(view: (props: Props) => string, props: Props): string {
  return view(props);
}
const nameText = "Sam";
console.log(<Badge name={nameText} />);
