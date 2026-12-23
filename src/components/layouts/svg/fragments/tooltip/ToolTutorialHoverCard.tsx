// In Brushless this shows a tutorial video when you hover a tool. Tutorials are switched
// off in production (TUTORIALS_ENABLED = false), so this copy just renders the button.
const ToolTutorialHoverCard = (props: {
  toolName: string;
  children: React.ReactNode;
}) => <>{props.children}</>;

export default ToolTutorialHoverCard;
