export function Tabs(props) {
  const { todos } = props;
  const tabs = ["All", "Open", "completed"];
  return (
    <nav className="tab-container">
      {tabs.map((tab, tabindex) => {
        const numb =
          tab === "All"
            ? todos.length
            : tab === "Open"
            ? todos.filter(val => !val.complete).length
            : todos.filter(val => val.complete).length;

        return (
          <button key={tabindex} className="tab-button">
            <h4>
              {tab}
            <span>{numb}</span>
            </h4>
          </button>
        );
      })}
    </nav>
  );
}
