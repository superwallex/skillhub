import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const entry = join(root, "ui", "src", "app.ts");
const outHtml = join(root, "ui", "app.html");

const result = await build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: "iife",
  platform: "browser",
  target: ["es2020"],
  minify: true,
});

const jsBundle = result.outputFiles[0].text;

const css = `
*, *::before, *::after {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: hidden;
  background-color: #EDF1F7;
  color: #0F172A;
  font-family: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "PingFang TC", "Hiragino Sans", "Apple SD Gothic Neo", "Microsoft YaHei UI", "Microsoft JhengHei UI", "Yu Gothic UI", "Malgun Gothic", "Noto Sans CJK SC", sans-serif;
  font-size: 13px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
}

button, input, textarea {
  font-family: inherit;
}

.hidden {
  display: none !important;
}

.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.no-underline {
  text-decoration: none;
}

.mono {
  font-family: "Cascadia Mono", Consolas, ui-monospace, SFMono-Regular, Menlo, monospace;
}

/* 三段式工作台框架 */
.omni-app {
  background-color: #EDF1F7;
  color: #0F172A;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.omni-body {
  flex: 1 1 0%;
  display: flex;
  min-height: 0;
  position: relative;
}

/* 左侧栏 212px */
.omni-sidebar {
  width: 212px;
  flex-shrink: 0;
  background-color: #FFFFFF;
  border-right: 1px solid #D0D8E5;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
  user-select: none;
}

.sidebar-top {
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  min-height: 0;
}

.brand-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 4px 0;
}

.brand-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.brand-logo {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background-color: #2563EB;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

.brand-name {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: #0F172A;
}

.brand-side-icon {
  color: #64748B;
  display: inline-flex;
}

.nav-section-title {
  padding: 0 8px;
  margin-bottom: 6px;
  font-size: 11.5px;
  font-weight: 600;
  color: #64748B;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.omni-nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  color: #475569;
  background: transparent;
  cursor: pointer;
  border: 1px solid transparent;
  text-align: left;
  transition: background-color 0.12s ease, color 0.12s ease;
}

.omni-nav-item:hover {
  background-color: #F1F5F9;
  color: #0F172A;
}

.omni-nav-item[data-active="true"] {
  background-color: #FFFFFF;
  color: #0F172A;
  font-weight: 600;
  border-color: #D5DFEC;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06);
}

.nav-item-main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.nav-icon {
  color: #64748B;
  flex-shrink: 0;
}

.nav-icon.is-active {
  color: #2563EB;
}

.nav-count {
  font-size: 11.5px;
  color: #64748B;
  flex-shrink: 0;
}

.sidebar-footer {
  padding: 12px 4px 0;
  border-top: 1px solid #E2E8F0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #475569;
}

.sidebar-avatar {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background-color: #0F172A;
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sidebar-sync-title {
  font-weight: 500;
  color: #0F172A;
}

.sidebar-sync-sub {
  font-size: 11px;
  color: #64748B;
}

/* 右侧主区 */
.omni-main-wrap {
  flex: 1 1 0%;
  min-width: 0;
  padding: 10px;
  display: flex;
  flex-direction: column;
}

.omni-main-shell {
  flex: 1 1 0%;
  min-height: 0;
  background-color: #F6F8FB;
  border: 1px solid #D0D8E5;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.omni-header {
  padding: 12px 20px;
  border-bottom: 1px solid #D0D8E5;
  background-color: rgba(255, 255, 255, 0.72);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.header-title {
  font-size: 15px;
  font-weight: 600;
  color: #0F172A;
  margin: 0;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid #D5DFEC;
  background-color: #FFFFFF;
  color: #475569;
  white-space: nowrap;
}

.status-dot-green {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: #10B981;
  flex-shrink: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.project-picker-wrap,
.lang-picker-wrap {
  position: relative;
}

.project-dropdown {
  position: absolute;
  right: 0;
  margin-top: 6px;
  width: 248px;
  padding: 8px;
  z-index: 50;
}

.lang-dropdown {
  position: absolute;
  right: 0;
  margin-top: 6px;
  width: 184px;
  padding: 6px;
  z-index: 55;
}

.lang-dropdown-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lang-code-tag {
  font-size: 11px;
  color: #64748B;
  flex-shrink: 0;
}

.proj-option.is-active .lang-code-tag {
  color: #2563EB;
}

.proj-search-input {
  width: 100%;
  border-radius: 6px;
  border: 1px solid #C4D0E0;
  background-color: #F8FAFD;
  padding: 6px 10px;
  font-size: 12px;
  color: #0F172A;
  margin-bottom: 6px;
  outline: none;
}

.proj-search-input:focus {
  border-color: #2563EB;
}

.proj-dropdown-list {
  max-height: 224px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.proj-option {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 12px;
  color: #475569;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
}

.proj-option:hover {
  background-color: #F1F5F9;
}

.proj-option.is-active {
  background-color: #EFF6FF;
  color: #2563EB;
  font-weight: 600;
}

.proj-option-count {
  color: #64748B;
  flex-shrink: 0;
}

.proj-empty {
  padding: 12px 0;
  text-align: center;
  font-size: 12px;
  color: #64748B;
}

/* 卡片与按钮 */
.omni-card {
  background-color: #FFFFFF;
  border: 1px solid #D5DFEC;
  border-radius: 11px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.omni-card:hover {
  border-color: #B6C6DC;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
}

.omni-card[data-selected="true"] {
  border: 1.8px solid #2563EB;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.10);
}

.omni-btn {
  background-color: #FFFFFF;
  color: #0F172A;
  border: 1px solid #D5DFEC;
  border-radius: 7px;
  padding: 5px 12px;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}

.omni-btn:hover {
  background-color: #F1F5F9;
  border-color: #94A3B8;
}

.omni-btn.btn-sm {
  padding: 4px 10px;
  font-size: 12px;
}

.omni-btn.btn-xs {
  padding: 3px 9px;
  font-size: 12px;
}

.omni-btn.btn-link-blue {
  color: #2563EB;
  flex-shrink: 0;
}

.mobile-nav-btn {
  display: none;
}

.omni-btn-blue {
  background-color: #5B9BF3;
  color: #FFFFFF;
  border: 1px solid #4A8BE6;
  border-radius: 7px;
  padding: 5px 13px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.12s ease;
}

.omni-btn-blue:hover {
  background-color: #3B82F6;
}

.omni-btn-blue:disabled {
  opacity: 0.65;
  cursor: default;
}

.omni-btn-green {
  background-color: #10B981;
  color: #FFFFFF;
  border: 1px solid #059669;
  border-radius: 7px;
  padding: 4px 11px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: background-color 0.12s ease;
}

.omni-btn-green:hover {
  background-color: #059669;
}

.omni-badge-teal {
  background-color: #E6F7F2;
  color: #0F766E;
  border: 1px solid #BFECE0;
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 9px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
}

.omni-badge-amber {
  background-color: #FEF5E7;
  color: #B45309;
  border: 1px solid #F7DCA8;
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 9px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
}

.omni-pill {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 500;
  color: #475569;
  background-color: #FFFFFF;
  border: 1px solid #D5DFEC;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.12s ease;
}

.omni-pill:hover {
  background-color: #EEF3FA;
  color: #0F172A;
}

.omni-pill[data-active="true"] {
  background-color: #EFF6FF;
  color: #2563EB;
  border-color: #93C5FD;
  font-weight: 600;
}

/* 工作区内容滚动层 */
.workspace-scroll {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 20px;
}

.omni-scroll::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}

.omni-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.omni-scroll::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.35);
  border-radius: 999px;
}

.omni-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.6);
}

/* 顶部 4 张概览卡 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.stat-card {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 108px;
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: #64748B;
}

.stat-val {
  font-size: 22px;
  font-weight: 700;
  color: #0F172A;
  letter-spacing: -0.02em;
}

.stat-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: #64748B;
}

.stat-bottom > span:first-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stat-bottom > span:last-child {
  text-align: right;
  flex-shrink: 0;
}

.stat-ok {
  color: #10B981;
  font-weight: 500;
}

.stat-proj-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 4px 0;
}

.stat-proj-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.stat-proj-name {
  color: #475569;
}

.stat-proj-cnt {
  font-weight: 600;
  color: #0F172A;
  flex-shrink: 0;
}

.stat-hint {
  font-size: 11.5px;
  color: #64748B;
}

.link-action {
  background: transparent;
  border: none;
  padding: 0;
  color: #2563EB;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
}

.link-action:hover {
  text-decoration: underline;
}

/* 筛选条与搜索框 */
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.pill-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  max-width: 100%;
}

.search-input {
  width: 240px;
  max-width: 100%;
  border-radius: 8px;
  border: 1px solid #C4D0E0;
  background-color: #FFFFFF;
  padding: 6px 12px 6px 32px;
  font-size: 12px;
  color: #0F172A;
  outline: none;
}

.search-input:focus {
  border-color: #2563EB;
}

.search-icon {
  position: absolute;
  left: 10px;
  top: 8px;
  color: #64748B;
  pointer-events: none;
}

/* 选中项快捷口令条 */
.active-strip {
  padding: 8px 14px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.active-strip-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  max-width: 100%;
  flex: 1 1 200px;
}

.strip-title {
  font-size: 12px;
  font-weight: 700;
  color: #0F172A;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.strip-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: #EFF6FF;
  color: #2563EB;
  font-weight: 500;
  white-space: nowrap;
}

.strip-cmd {
  font-size: 12px;
  color: #475569;
  min-width: 0;
}

.active-strip-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

/* 两列资产卡片网格 */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  padding-bottom: 8px;
}

.asset-card {
  padding: 16px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  min-height: 126px;
  min-width: 0;
  overflow: hidden;
}

.asset-card > div {
  min-width: 0;
}

.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.card-title-wrap {
  min-width: 0;
  flex: 1 1 0%;
}

.card-title {
  font-size: 14.5px;
  font-weight: 700;
  color: #0F172A;
}

.card-slug {
  font-size: 12px;
  color: #64748B;
  margin-top: 2px;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.card-meta {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: #475569;
}

.card-meta-right {
  font-weight: 500;
  color: #0F172A;
}

.card-summary {
  font-size: 12px;
  color: #475569;
  margin: 0;
  line-height: 1.55;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 详情页 */
.detail-top-card {
  padding: 20px;
  margin-bottom: 16px;
}

.detail-top-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.detail-title-col {
  min-width: 0;
  flex: 1 1 280px;
}

.detail-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.detail-title {
  font-size: 20px;
  font-weight: 700;
  color: #0F172A;
  margin: 0;
}

.detail-summary {
  font-size: 13.5px;
  color: #475569;
  margin: 6px 0 0;
}

.detail-head-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  flex-shrink: 0;
}

.detail-clients-bar {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #E2E8F0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.detail-clients-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.client-status-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.client-status-item.is-ok {
  color: #059669;
  font-weight: 600;
}

.client-status-item.is-missing {
  color: #64748B;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: #CBD5E1;
}

.status-dot.is-ok {
  background-color: #10B981;
}

.status-sep {
  color: #D0D8E5;
}

.detail-local-path {
  font-size: 12px;
  color: #64748B;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.install-cmd-box {
  margin-top: 12px;
  border-radius: 8px;
  background-color: #F8FAFD;
  border: 1px solid #D5DFEC;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.install-cmd-text {
  font-size: 12px;
  color: #475569;
  min-width: 0;
  word-break: break-all;
}

.install-cmd-label {
  font-weight: 600;
  color: #0F172A;
}

.detail-tabs-card {
  padding: 8px 20px 20px;
}

.detail-tabs-nav {
  display: flex;
  align-items: center;
  gap: 24px;
  border-bottom: 1px solid #E2E8F0;
  margin-bottom: 20px;
  overflow-x: auto;
  overflow-y: hidden;
}

.detail-tab {
  padding: 8px 2px 9px;
  font-size: 13px;
  font-weight: 500;
  color: #64748B;
  background: transparent;
  border: none;
  cursor: pointer;
  position: relative;
  white-space: nowrap;
}

.detail-tab:hover {
  color: #0F172A;
}

.detail-tab[data-active="true"] {
  color: #2563EB;
  font-weight: 600;
}

.detail-tab[data-active="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: #2563EB;
}

.principle-box {
  margin-bottom: 24px;
}

.section-heading {
  font-size: 14.5px;
  font-weight: 700;
  color: #0F172A;
  margin: 0;
}

.section-para {
  font-size: 13.5px;
  color: #475569;
  margin: 6px 0 0;
  line-height: 1.6;
}

.skill-groups-wrap {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.group-heading {
  font-size: 14px;
  font-weight: 700;
  color: #0F172A;
  margin: 0 0 10px;
}

.group-table {
  border: 1px solid #D5DFEC;
  border-radius: 8px;
  overflow: hidden;
  background-color: #FFFFFF;
}

.group-row {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid #E2E8F0;
}

.group-row:last-child {
  border-bottom: none;
}

.group-row:hover {
  background-color: #F8FAFD;
}

.group-row-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.group-row-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.group-row-title {
  font-size: 13.5px;
  font-weight: 600;
  color: #0F172A;
}

.code-chip {
  font-size: 12px;
  color: #475569;
  background-color: #EDF1F7;
  padding: 2px 6px;
  border-radius: 4px;
}

.group-row-desc {
  font-size: 13px;
  color: #475569;
  margin: 0;
}

.cmd-preview {
  font-size: 12px;
  color: #2563EB;
  background-color: #F8FAFD;
  padding: 5px 10px;
  border-radius: 4px;
  border: 1px solid #E2E8F0;
  word-break: break-all;
}

.proj-usage-row {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid #E2E8F0;
}

.proj-usage-row:last-child {
  border-bottom: none;
}

.proj-usage-row:hover {
  background-color: #F8FAFD;
}

.proj-usage-info {
  min-width: 0;
}

.proj-usage-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.proj-usage-name {
  font-size: 14px;
  font-weight: 600;
  color: #0F172A;
}

.proj-usage-date {
  font-size: 12px;
  color: #64748B;
}

.proj-usage-desc {
  font-size: 13px;
  color: #475569;
  margin-top: 2px;
}

.notes-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tips-list {
  padding-left: 20px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13.5px;
  color: #475569;
}

.empty-note-hint {
  font-size: 13px;
  color: #64748B;
}

.note-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.note-save-hint {
  font-size: 12px;
  color: #64748B;
}

.note-textarea {
  width: 100%;
  border-radius: 8px;
  border: 1px solid #C4D0E0;
  background-color: #F8FAFD;
  padding: 8px 12px;
  font-size: 13px;
  color: #0F172A;
  resize: vertical;
  outline: none;
}

.note-textarea:focus {
  border-color: #2563EB;
}

/* 底部 26px 极简状态条 */
.omni-footer {
  height: 26px;
  padding: 0 14px;
  background-color: #FFFFFF;
  border-top: 1px solid #D0D8E5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 11.5px;
  color: #64748B;
  flex-shrink: 0;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.empty-box {
  padding: 56px 20px;
  text-align: center;
  font-size: 13.5px;
  color: #64748B;
}

.empty-tab-box {
  padding: 40px 16px;
  text-align: center;
  font-size: 13.5px;
  color: #64748B;
}

.spinner {
  width: 22px;
  height: 22px;
  border: 2px solid #D5DFEC;
  border-top-color: #2563EB;
  border-radius: 50%;
  margin: 0 auto;
  animation: spin 0.75s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.toast {
  position: fixed;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 999px;
  background-color: #0F172A;
  color: #FFFFFF;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.22);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
  z-index: 80;
}

.toast[data-visible="true"] {
  opacity: 1;
}

/* 宽屏/中等屏/右侧栏窄屏自适应 */
@media (max-width: 1020px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .cards-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 720px) {
  .omni-sidebar {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 60;
    transform: translateX(-100%);
    transition: transform 0.18s ease;
    box-shadow: 4px 0 18px rgba(15, 23, 42, 0.12);
  }
  .omni-sidebar[data-mobile-open="true"] {
    transform: translateX(0);
  }
  .mobile-nav-btn {
    display: inline-flex;
  }
  .omni-main-wrap {
    padding: 6px;
  }
  .omni-header {
    padding: 10px 12px;
  }
  .workspace-scroll {
    padding: 12px;
  }
  .search-wrap {
    width: 100%;
  }
  .search-input {
    width: 100%;
    max-width: none;
  }
  .footer-middle {
    display: none;
  }
}
`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SkillHub · Skills & Plugins Hub</title>
  <style>${css}</style>
</head>
<body>
  <div class="omni-app">
    <div class="omni-body">
      <aside id="omniSidebar" class="omni-sidebar" data-mobile-open="false">
        <div class="sidebar-top omni-scroll">
          <div class="brand-row">
            <div class="brand-left">
              <div class="brand-logo" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
              </div>
              <span class="brand-name">SkillHub</span>
            </div>
            <span class="brand-side-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>
            </span>
          </div>

          <div>
            <div id="navCatHeading" class="nav-section-title">Categories</div>
            <div id="navCategoryList" class="nav-list"></div>
          </div>

          <div>
            <div id="navCliHeading" class="nav-section-title">Clients</div>
            <div id="navClientList" class="nav-list"></div>
          </div>
        </div>

        <div class="sidebar-footer">
          <span class="sidebar-avatar">L</span>
          <div style="min-width:0">
            <div id="sidebarSyncTitle" class="sidebar-sync-title truncate">Local Sync Active</div>
            <div id="sidebarSyncSub" class="sidebar-sync-sub">AGY · Codex · Claude</div>
          </div>
        </div>
      </aside>

      <div class="omni-main-wrap">
        <div class="omni-main-shell">
          <header class="omni-header">
            <div class="header-left">
              <button type="button" id="mobileNavToggle" class="omni-btn btn-sm mobile-nav-btn" aria-label="Toggle Menu">Menu</button>
              <button type="button" id="backToListBtn" class="hidden omni-btn btn-sm">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
                <span id="backToListLabel">Back</span>
              </button>
              <h1 id="headerTitle" class="header-title truncate">Skills & Plugins</h1>
              <span class="header-badge">
                <span class="status-dot-green"></span>
                <span id="headerBadgeText">0 matched</span>
              </span>
            </div>

            <div class="header-actions">
              <div class="project-picker-wrap" id="projectPickerWrap">
                <button type="button" id="projectPickerBtn" class="omni-btn">
                  <span id="projectLabel" style="color:#64748B">Project:</span>
                  <span id="projectPickerText" style="font-weight:600;color:#0F172A">All Projects</span>
                  <svg style="color:#64748B" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div id="projectDropdown" class="hidden omni-card project-dropdown">
                  <input
                    id="projectSearchInput"
                    type="text"
                    placeholder="Search projects..."
                    class="proj-search-input"
                  />
                  <div id="projectDropdownList" class="proj-dropdown-list omni-scroll"></div>
                </div>
              </div>

              <button type="button" id="refreshBtn" class="omni-btn-blue">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                <span id="refreshBtnLabel">Refresh</span>
              </button>
              <button type="button" id="syncCheckBtn" class="omni-btn">Sync Gaps</button>
              <button type="button" id="copyGuideBtn" class="omni-btn">Export</button>
              <div class="lang-picker-wrap" id="langPickerWrap">
                <button type="button" id="langPickerBtn" class="omni-btn" title="Switch language" aria-haspopup="listbox">
                  <svg style="color:#64748B;flex-shrink:0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>
                  <span id="langPickerText">EN</span>
                  <svg style="color:#64748B;flex-shrink:0" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div id="langDropdown" class="hidden omni-card lang-dropdown" role="listbox">
                  <div id="langDropdownList" class="lang-dropdown-list"></div>
                </div>
              </div>
            </div>
          </header>

          <div id="workspaceScroll" class="workspace-scroll omni-scroll"></div>
        </div>
      </div>
    </div>

    <footer class="omni-footer">
      <div class="footer-left">
        <span class="status-dot-green"></span>
        <span id="footerLeft" class="truncate">Ready</span>
      </div>
      <div id="footerMiddle" class="footer-middle truncate">
        Local dirs: ~/.gemini/config/plugins · ~/.agents/skills · ~/.codex · ~/.claude
      </div>
      <div id="footerRight" class="mono" style="flex-shrink:0">AGY 0 · Codex 0 · Claude 0</div>
    </footer>
  </div>

  <div id="toast" class="toast" role="status" data-visible="false">Copied to clipboard</div>
  <script>${jsBundle}</script>
</body>
</html>
`;

mkdirSync(dirname(outHtml), { recursive: true });
writeFileSync(outHtml, html, "utf8");
console.log(`Built ${outHtml} (${Buffer.byteLength(html, "utf8")} bytes)`);
