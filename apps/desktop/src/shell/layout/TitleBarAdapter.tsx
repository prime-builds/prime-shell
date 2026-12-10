import React from "react";
import { makeStyles, tokens } from "@fluentui/react-components";
import { TITLE_BAR_HEIGHT } from "../types";

const useStyles = makeStyles({
  titleBar: {
    height: `${TITLE_BAR_HEIGHT}px`,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: tokens.colorNeutralBackground2,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    userSelect: "none",
    paddingLeft: "12px",
    paddingRight: 0,
    boxSizing: "border-box",
    flexShrink: 0,
    zIndex: 100,
  },
  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexGrow: 1,
    overflow: "hidden",
  },
  appTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground1,
    whiteSpace: "nowrap",
  },
  viewTitle: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
});

interface TitleBarAdapterProps {
  title?: string;
  viewName?: string;
}

export const TitleBarAdapter: React.FC<TitleBarAdapterProps> = ({
  title = "Prime Shell",
  viewName,
}) => {
  const styles = useStyles();

  return (
    <header
      data-tauri-drag-region
      className={styles.titleBar}
      aria-label="Application Title Bar"
    >
      <div data-tauri-drag-region className={styles.leftSection}>
        <span data-tauri-drag-region className={styles.appTitle}>
          {title}
        </span>
        {viewName && (
          <>
            <span data-tauri-drag-region style={{ color: tokens.colorNeutralStroke1 }}>
              /
            </span>
            <span data-tauri-drag-region className={styles.viewTitle}>
              {viewName}
            </span>
          </>
        )}
      </div>

    </header>
  );
};
