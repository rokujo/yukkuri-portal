"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import type { PortalGroup, PortalPick, PortalSubject } from "@/lib/portal";

type Props = {
  groups: PortalGroup[];
  picks: PortalPick[];
  subjects: PortalSubject[];
};

export default function PortalCatalog({ groups, picks, subjects }: Props) {
  const [currentSubject, setCurrentSubject] = useState<PortalSubject>("すべて");
  const [currentQuery, setCurrentQuery] = useState("");
  const composingRef = useRef(false);
  const validSubjects = useMemo(() => new Set<string>(subjects), [subjects]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("s");
    if (s && validSubjects.has(s)) {
      setCurrentSubject(s as PortalSubject);
    }
  }, [validSubjects]);

  function handleSelectSubject(subject: PortalSubject) {
    setCurrentSubject(subject);
    const url = new URL(window.location.href);
    if (subject === "すべて") {
      url.searchParams.delete("s");
    } else {
      url.searchParams.set("s", subject);
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  const normalizedQuery = currentQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return groups
      .map((group) => {
        const items = group.items.filter((item) => {
          const matchSubj =
            currentSubject === "すべて" || item.group === currentSubject;
          const matchQ =
            !normalizedQuery || item.searchText.includes(normalizedQuery);
          return matchSubj && matchQ;
        });
        return { ...group, items };
      })
      .filter((group) => group.items.length > 0);
  }, [groups, currentSubject, normalizedQuery]);

  const totalVisible = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const showPicks = currentSubject === "すべて" && !normalizedQuery;

  return (
    <>
      <section className="controls" aria-label="教材を探す">
        <div className="search-wrap">
          <input
            id="searchInput"
            className="search-input"
            type="search"
            placeholder="科目や教材名で探す"
            aria-label="科目や教材名で探す"
            autoComplete="off"
            defaultValue=""
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onCompositionEnd={(e) => {
              composingRef.current = false;
              setCurrentQuery(e.currentTarget.value);
            }}
            onChange={(e) => {
              if (composingRef.current) return;
              setCurrentQuery(e.currentTarget.value);
            }}
          />
        </div>
        <div className="subject-bar" role="group" aria-label="科目で絞り込む">
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              className="subject-btn"
              aria-pressed={currentSubject === subject}
              onClick={() => handleSelectSubject(subject)}
            >
              {subject}
            </button>
          ))}
        </div>
      </section>

      <section
        className="picks-section"
        id="picksSection"
        aria-labelledby="picksHeading"
        hidden={!showPicks}
      >
        <div className="section-bar">
          <h2 id="picksHeading">まず開くなら</h2>
          <span className="section-count">覚える・解く・書く</span>
        </div>
        <div className="picks-grid">
          {picks.map((pick) => (
            <a
              key={pick.id}
              className="pick-item"
              href={pick.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("app_click", {
                  appId: pick.id,
                  appName: pick.title,
                  subject: pick.subject,
                  access: "free",
                })
              }
            >
              <span className="pick-purpose">{pick.purpose}</span>
              <span className="pick-title">{pick.title}</span>
              <span className="pick-desc">{pick.desc}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="catalogHeading">
        <div className="section-bar">
          <h2 id="catalogHeading">収録一覧</h2>
          <span className="section-count" id="resultCount" aria-live="polite">
            {totalVisible}件
          </span>
        </div>

        <a
          className="anki-all-bar"
          href="https://anki-seven-black.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>暗記カード全デッキをまとめて見る（発展版・復習数一覧）</span>
          <span className="bar-arrow" aria-hidden="true">
            開く →
          </span>
        </a>

        <div id="catalogRoot">
          {filteredGroups.map((group) => (
            <section
              key={group.name}
              className="subject-group"
              data-group={group.name}
            >
              <h3 className="group-heading">
                <span>{group.name}</span>
                <span className="group-count">{group.items.length}件</span>
              </h3>
              <ul className="item-list">
                {group.items.map((item) => (
                  <li key={item.id} className="item-entry">
                    <a
                      className="item-row"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        track("app_click", {
                          appId: item.id,
                          appName: item.title,
                          subject: item.subject,
                          access: "free",
                        })
                      }
                    >
                      <span className="item-meta">{item.meta}</span>
                      <span className="item-main">
                        <span className="item-title">{item.title}</span>
                        <span className="item-desc">{item.desc}</span>
                      </span>
                      <span className="item-arrow" aria-hidden="true">
                        開く →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div id="emptyState" className="empty-state" hidden={totalVisible !== 0}>
            見つかりませんでした。言葉を短くするか、科目から探してみてください。
          </div>
        </div>
      </section>
    </>
  );
}
