import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { response } from "../data/response";
import {
  DataGrid,
  type GridColumnGroup,
  type GridColDef,
  type GridColumnNode
} from "@mui/x-data-grid";

function App() {
  const [count, setCount] = useState(0);

  const columnGroups = response.columnGroups;
  const colums = response.columns;
  const rows = response.rows;
  const columDefs: GridColDef[] = colums.map((col) => ({
    field: col.id,
  }));

  const columnMemberships = colums.reduce<
    {
      columnId: string;
      memberships: { columnGroupId: string; quadrant: string }[];
    }[]
  >((acc, column) => {
    acc.push({ columnId: column.id, memberships: [] });

    columnGroups.forEach((columnGroup) => {
      const quadrant = columnGroup.values[column.groupId];
      const membership = acc.find(
        (columnMembership) => columnMembership.columnId === column.id,
      );
      if (membership) {
        membership.memberships.push({
          columnGroupId: columnGroup.id,
          quadrant,
        });
      }
    });

    return acc;
  }, []);

  const recursiveFindGroup = (
    ob: GridColumnGroup[],
    groupPathIds: string[],
  ) => {
    let currenGroup: GridColumnGroup | undefined;
    currenGroup = ob.find(({ groupId }) => groupId === groupPathIds[0]);
    groupPathIds.forEach((groupPath, idx) => {
      if (idx === 0) return;
      const newNestedGroup = currenGroup?.children
        .filter((o) => "groupId" in o)
        .find(({ groupId }) => groupId === groupPath);
      if (!newNestedGroup) {
        const newGroup = { groupId: groupPath, children: [] };
        currenGroup?.children.push(newGroup);
        currenGroup = currenGroup?.children
          .filter((o) => "groupId" in o)
          .find(({ groupId }) => groupId === groupPath);
      } else {
        currenGroup = newNestedGroup;
      }
    });

    return currenGroup;
  };

  const gridColumnGroups: GridColumnGroup[] = columnMemberships.reduce<
    GridColumnGroup[]
  >((acc, memberships) => {
    const columnId = memberships.columnId;

    memberships.memberships?.forEach((membership, idx) => {
      const membershipPathRelations = memberships.memberships
        .slice(0, idx + 1)
        .map(({ quadrant }) => quadrant);
      const isLeafMembership = idx === memberships.memberships.length - 1;

      console.log({ membershipPathRelations });

      let group = recursiveFindGroup(acc, membershipPathRelations);

      if (!group) {
        group = { groupId: membership.quadrant, children: [] };
        acc.push(group);
      }

      if (isLeafMembership) {
        group.children.push({ field: columnId });
      }
    });

    return acc;
  }, []);

  console.log({ gridColumnGroups });

  const toColumnGroupingModel = (
    columns: (typeof response)['columns'],
    columnGroups: (typeof response)["columnGroups"],
  ): GridColumnGroup[] => {
    const model: GridColumnNode[] = [];

    for (const column of columns) {
      const path = columnGroups.map((level) => level.values[column.groupId]);
conosle.log(path)
      const leafChildren = path.reduce<GridColumnNode[]>(
        (siblings, headerName, depth) => {
          const groupId = path.slice(0, depth + 1).join("/");

          let group = siblings.find(
            (node): node is GridColumnGroup =>
              "groupId" in node && node.groupId === groupId,
          );

          if (!group) {
            group = { groupId, headerName, children: [] };
            siblings.push(group);
          }

          return group.children;
        },
        model,
      );

      leafChildren.push({ field: column.id });
    }

    return model as GridColumnGroup[];
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <DataGrid
          columns={columDefs}
          rows={rows}
          // columnGroupingModel={gridColumnGroups}
        />
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
