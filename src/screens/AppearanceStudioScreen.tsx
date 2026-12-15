import React, { useState } from 'react';
import {
  Palette,
  Type,
  LogIn,
  Eye,
  Image as ImageIcon,
  RotateCcw,
  Save,
  Sun,
  Moon,
  Monitor,
  Lock,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { REQUIRED_ADMIN_SCREENS, useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import { SPACE_NAVIGATION } from '../components/ShellLayout';
import {
  BgPatternStyle,
  FontPreset,
  LoginLayoutStyle,
  LogoBadgeStyle,
  ScreenId,
  ThemeMode,
} from '../types/qm';

type StudioTab = 'theme' | 'branding' | 'login' | 'menu' | 'backgrounds';

const BRAND_ACCENT_SWATCHES = [
  { name: 'SAP Fiori Blue', hex: '#0070F2' },
  { name: 'Horizon Teal', hex: '#0d9488' },
  { name: 'Executive Indigo', hex: '#4f46e5' },
  { name: 'Sapphire Cyan', hex: '#0284c7' },
  { name: 'Amber Gold', hex: '#d97706' },
  { name: 'Crimson Rose', hex: '#e11d48' },
];

const LEFT_MENU_SWATCHES = [
  { name: 'Horizon Dark Rail', hex: '#161c22' },
  { name: 'Deep Carbon', hex: '#0e1318' },
  { name: 'Midnight Navy', hex: '#101b2d' },
  { name: 'Slate Graphite', hex: '#1f2937' },
  { name: 'Morning Light Rail', hex: '#eef2f6' },
  { name: 'Pure White Rail', hex: '#ffffff' },
];

export function getPatternCss(pattern: BgPatternStyle, accent: string, isLight: boolean): React.CSSProperties {
  const lineColor = isLight ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.07)';
  switch (pattern) {
    case 'grid':
      return {
        backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: '20px 20px',
      };
    case 'dots':
      return {
        backgroundImage: `radial-gradient(${lineColor} 1.25px, transparent 1.25px)`,
        backgroundSize: '14px 14px',
      };
    case 'diagonals':
      return {
        backgroundImage: `repeating-linear-gradient(45deg, ${lineColor} 0, ${lineColor} 1px, transparent 1px, transparent 12px)`,
      };
    case 'mesh':
      return {
        backgroundImage: `radial-gradient(circle at 20% 20%, ${accent}38, transparent 55%), radial-gradient(circle at 80% 80%, ${accent}24, transparent 55%)`,
      };
    default:
      return {};
  }
}

export const AppearanceStudioScreen: React.FC = () => {
  const {
    appearance,
    isAppearanceDirty,
    updateAppearance,
    saveAppearanceForEveryone,
    discardAppearanceChanges,
    resetAppearanceToDefaults,
  } = useQM();

  const [tab, setTab] = useState<StudioTab>('theme');

  const resolvedIsLight =
    appearance.themeMode === 'light' ||
    (appearance.themeMode === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: light)').matches);

  const toggleMenuVisibility = (screenId: ScreenId) => {
    if (REQUIRED_ADMIN_SCREENS.includes(screenId)) return;
    const isHidden = appearance.hiddenMenuScreens.includes(screenId);
    const nextHidden = isHidden
      ? appearance.hiddenMenuScreens.filter((id) => id !== screenId)
      : [...appearance.hiddenMenuScreens, screenId];
    updateAppearance({ hiddenMenuScreens: nextHidden });
  };

  const tabs: { id: StudioTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'theme', label: 'Theme & Colours', icon: Palette },
    { id: 'branding', label: 'Text & Branding', icon: Type },
    { id: 'login', label: 'Login Page', icon: LogIn },
    { id: 'menu', label: 'Menu Visibility', icon: Eye },
    { id: 'backgrounds', label: 'Logo & Backgrounds', icon: ImageIcon },
  ];

  const renderLogoBadge = (sizeClass = 'w-8 h-8 text-xs') => {
    const code = (appearance.logoCode || 'PB').slice(0, 3).toUpperCase();
    if (appearance.logoBadgeStyle === 'outlined') {
      return (
        <div
          className={`${sizeClass} rounded-[6px] flex items-center justify-center font-bold border-2 shrink-0`}
          style={{ borderColor: appearance.brandAccent, color: appearance.brandAccent }}
        >
          {code}
        </div>
      );
    }
    if (appearance.logoBadgeStyle === 'rounded') {
      return (
        <div
          className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-white shrink-0`}
          style={{ backgroundColor: appearance.brandAccent }}
        >
          {code}
        </div>
      );
    }
    return (
      <div
        className={`${sizeClass} rounded-[6px] flex items-center justify-center font-bold text-white shrink-0`}
        style={{ backgroundColor: appearance.brandAccent }}
      >
        {code}
      </div>
    );
  };

  return (
    <div className="space-y-5 pb-20">
      {/* Header with Reset to Horizon Defaults */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Appearance Studio</h1>
            <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            FLP_THEME · Live SAP Fiori Launchpad Theming, Branding, Typography Scale & Menu Visibility Governance
          </p>
        </div>

        <button
          onClick={resetAppearanceToDefaults}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#4db1ff]" />
          Reset to Horizon Defaults
        </button>
      </div>

      {/* Main Split: Left 5-Tab Studio + Right Sticky Live Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: 5 Tabs + Controls */}
        <div className="xl:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-1 p-1.5 bg-[#161c22] border border-[#2e3742] rounded-[8px]">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[6px] whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#0070F2] text-white fiori-btn-primary'
                      : 'text-[#9fb0c2] hover:text-white hover:bg-[#232b33]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-5">
            {/* TAB 1: Theme & Colours */}
            {tab === 'theme' && (
              <>
                <div>
                  <h2 className="text-sm font-semibold text-white mb-1">Shell Theme Mode</h2>
                  <p className="text-xs text-[#8fa1b3] mb-3">
                    Switches the entire SAP S/4HANA QC Module live between Dark Horizon, Light Morning, or OS preference.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'dark' as ThemeMode, label: 'Dark Horizon', sub: '#12171c Canvas', icon: Moon },
                        { id: 'light' as ThemeMode, label: 'Light Morning', sub: '#f3f5f8 Canvas', icon: Sun },
                        { id: 'system' as ThemeMode, label: 'Follow Device', sub: 'OS Auto-Sync', icon: Monitor },
                      ]
                    ).map((m) => {
                      const Icon = m.icon;
                      const active = appearance.themeMode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            // Auto-pair sensible default rail when jumping to Light Morning or Dark Horizon
                            const railSuggestion =
                              m.id === 'light' && appearance.leftMenuColor === '#161c22'
                                ? '#eef2f6'
                                : m.id === 'dark' && (appearance.leftMenuColor === '#eef2f6' || appearance.leftMenuColor === '#ffffff')
                                ? '#161c22'
                                : appearance.leftMenuColor;
                            updateAppearance({ themeMode: m.id, leftMenuColor: railSuggestion });
                          }}
                          className={`p-3.5 rounded-lg border text-left cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#222a33] border-[#0070F2]'
                              : 'bg-[#161c22] border-[#2e3742] hover:border-[#4db1ff]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <Icon className={`w-4 h-4 ${active ? 'text-[#4db1ff]' : 'text-[#8fa1b3]'}`} />
                            {active && <Check className="w-3.5 h-3.5 text-[#4db1ff]" />}
                          </div>
                          <div className="text-xs font-semibold text-white mt-2">{m.label}</div>
                          <div className="text-[11px] font-mono text-[#8fa1b3] mt-0.5">{m.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Brand Accent Swatches */}
                <div className="pt-4 border-t border-[#2e3742]">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-xs font-semibold text-white">Brand Accent Colour</h3>
                      <p className="text-[11px] text-[#8fa1b3]">
                        Applies immediately to primary CTAs, active tabs, and Launchpad highlights.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#4db1ff]">{appearance.brandAccent}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {BRAND_ACCENT_SWATCHES.map((sw) => {
                      const active = appearance.brandAccent.toLowerCase() === sw.hex.toLowerCase();
                      return (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() => updateAppearance({ brandAccent: sw.hex })}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border text-xs cursor-pointer ${
                            active
                              ? 'bg-[#222a33] border-[#0070F2] text-white font-semibold'
                              : 'bg-[#161c22] border-[#2e3742] text-[#c5d0dc] hover:border-[#4db1ff]/40'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-[3px] shrink-0 border border-white/20"
                            style={{ backgroundColor: sw.hex }}
                          />
                          {sw.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Left Menu Colour Swatches */}
                <div className="pt-4 border-t border-[#2e3742]">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-xs font-semibold text-white">Left Menu Rail Colour</h3>
                      <p className="text-[11px] text-[#8fa1b3]">
                        Automatically adjusts navigation contrast for dark or light sidebars.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#4db1ff]">{appearance.leftMenuColor}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {LEFT_MENU_SWATCHES.map((sw) => {
                      const active = appearance.leftMenuColor.toLowerCase() === sw.hex.toLowerCase();
                      return (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() => updateAppearance({ leftMenuColor: sw.hex })}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border text-xs cursor-pointer ${
                            active
                              ? 'bg-[#222a33] border-[#0070F2] text-white font-semibold'
                              : 'bg-[#161c22] border-[#2e3742] text-[#c5d0dc] hover:border-[#4db1ff]/40'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-[3px] shrink-0 border border-[#64748b]/40"
                            style={{ backgroundColor: sw.hex }}
                          />
                          {sw.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: Text & Branding */}
            {tab === 'branding' && (
              <div className="space-y-5 text-xs">
                <div>
                  <label className="block text-xs font-semibold text-white mb-2">
                    Font Family Pairing
                  </label>
                  <select
                    value={appearance.fontPreset}
                    onChange={(e) =>
                      updateAppearance({ fontPreset: e.target.value as FontPreset })
                    }
                    className="w-full px-3 py-2 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                  >
                    <option value="horizon">Plus Jakarta Sans + Public Sans (Horizon Default)</option>
                    <option value="public">Public Sans Unified (High-Density Tables)</option>
                    <option value="sap72">SAP 72 / System Sans Clean</option>
                    <option value="ibm">IBM Plex Mono Display + Public Sans Body</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-[#2e3742]">
                  <div className="flex items-center justify-between mb-2">
                    <label className="font-semibold text-white">Global Interface Font Scale (85%–125%)</label>
                    <span className="font-mono font-bold text-[#4db1ff] tabular-nums">
                      {appearance.fontScalePct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={85}
                    max={125}
                    step={5}
                    value={appearance.fontScalePct}
                    onChange={(e) => updateAppearance({ fontScalePct: Number(e.target.value) })}
                    className="w-full accent-[#0070F2] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-[10.5px] text-[#7d90a3] mt-1">
                    <span>85% Compact</span>
                    <span>100% Standard</span>
                    <span>115% Comfort</span>
                    <span>125% Large</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-[#2e3742]">
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Company Name</label>
                    <input
                      type="text"
                      value={appearance.companyName}
                      onChange={(e) => updateAppearance({ companyName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Menu Subtitle</label>
                    <input
                      type="text"
                      value={appearance.menuTitle}
                      onChange={(e) => updateAppearance({ menuTitle: e.target.value })}
                      className="w-full px-3 py-2 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Logo Code (2–3 chars)</label>
                    <input
                      type="text"
                      maxLength={3}
                      value={appearance.logoCode}
                      onChange={(e) => updateAppearance({ logoCode: e.target.value.toUpperCase() })}
                      className="w-full px-3 py-2 font-mono uppercase bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Login Page */}
            {tab === 'login' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-white mb-2">Sign-In Page Layout</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'split' as LoginLayoutStyle, label: 'Split Showcase (50/50)' },
                        { id: 'centered' as LoginLayoutStyle, label: 'Centered Card' },
                        { id: 'minimal' as LoginLayoutStyle, label: 'Minimal Enterprise' },
                      ]
                    ).map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => updateAppearance({ loginLayout: l.id })}
                        className={`px-3 py-2 rounded-[6px] border text-left cursor-pointer ${
                          appearance.loginLayout === l.id
                            ? 'bg-[#222a33] border-[#0070F2] text-white font-semibold'
                            : 'bg-[#161c22] border-[#2e3742] text-[#9fb0c2]'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-[#8fa1b3] mb-1">Login Headline</label>
                  <input
                    type="text"
                    value={appearance.loginHeadline}
                    onChange={(e) => updateAppearance({ loginHeadline: e.target.value })}
                    className="w-full px-3 py-2 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#8fa1b3] mb-1">Login Subheadline</label>
                  <textarea
                    rows={2}
                    value={appearance.loginSubheadline}
                    onChange={(e) => updateAppearance({ loginSubheadline: e.target.value })}
                    className="w-full px-3 py-2 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Primary Sign-In CTA Label</label>
                    <input
                      type="text"
                      value={appearance.loginCtaLabel}
                      onChange={(e) => updateAppearance({ loginCtaLabel: e.target.value })}
                      className="w-full px-3 py-2 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Footer Legal Notice</label>
                    <input
                      type="text"
                      value={appearance.loginFooterNotice}
                      onChange={(e) => updateAppearance({ loginFooterNotice: e.target.value })}
                      className="w-full px-3 py-2 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                  <div>
                    <div className="font-medium text-white">Show Corporate SAP BTP IAS / SSO Button</div>
                    <div className="text-[11px] text-[#8fa1b3]">Displays secondary enterprise SAML 2.0 sign-in trigger</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateAppearance({ loginShowSso: !appearance.loginShowSso })}
                    className={`px-3 py-1 font-mono text-[11px] rounded-[4px] border cursor-pointer ${
                      appearance.loginShowSso
                        ? 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40'
                        : 'bg-[#232b33] text-[#8fa1b3] border-[#2e3742]'
                    }`}
                  >
                    {appearance.loginShowSso ? 'VISIBLE' : 'HIDDEN'}
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: Menu Visibility */}
            {tab === 'menu' && (
              <div className="space-y-4">
                <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px] text-xs text-[#9fb0c2] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4db1ff] shrink-0" />
                  <span>
                    Unchecking any app immediately hides it from the Left Navigation Rail. Group 6 Administration screens are <strong className="text-white">Locked Required</strong> to prevent administrative lockout.
                  </span>
                </div>

                <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                  {SPACE_NAVIGATION.map((space) => (
                    <div key={space.spaceId} className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-[#4db1ff] font-mono">
                        {space.shortTitle}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {space.items.map((item) => {
                          const isLocked = REQUIRED_ADMIN_SCREENS.includes(item.screenId);
                          const isVisible = !appearance.hiddenMenuScreens.includes(item.screenId);
                          return (
                            <label
                              key={item.screenId}
                              className={`flex items-center justify-between gap-2 p-2.5 rounded-[6px] border text-xs ${
                                isLocked
                                  ? 'bg-[#161c22] border-[#2e3742] opacity-90 cursor-not-allowed'
                                  : 'bg-[#161c22] hover:bg-[#232b33] border-[#2e3742] cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <input
                                  type="checkbox"
                                  checked={isVisible}
                                  disabled={isLocked}
                                  onChange={() => toggleMenuVisibility(item.screenId)}
                                  className="accent-[#0070F2] w-3.5 h-3.5 rounded shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="text-white font-medium truncate">{item.label}</div>
                                  <div className="font-mono text-[10.5px] text-[#7d90a3] truncate">
                                    {item.code}
                                  </div>
                                </div>
                              </div>
                              {isLocked && (
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#fbbf24] shrink-0">
                                  <Lock className="w-3 h-3" /> Required
                                </span>
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: Logo & Backgrounds */}
            {tab === 'backgrounds' && (
              <div className="space-y-5 text-xs">
                <div>
                  <label className="block font-semibold text-white mb-2">Logo Badge Style</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'filled' as LogoBadgeStyle, label: 'Filled Accent Square' },
                        { id: 'outlined' as LogoBadgeStyle, label: 'Outlined Horizon Frame' },
                        { id: 'rounded' as LogoBadgeStyle, label: 'Rounded Monogram' },
                      ]
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => updateAppearance({ logoBadgeStyle: s.id })}
                        className={`p-3 rounded-[6px] border text-left cursor-pointer ${
                          appearance.logoBadgeStyle === s.id
                            ? 'bg-[#222a33] border-[#0070F2] text-white font-semibold'
                            : 'bg-[#161c22] border-[#2e3742] text-[#9fb0c2]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2e3742]">
                  <label className="block font-semibold text-white mb-2">Shell & Sign-In Background Pattern</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'none' as BgPatternStyle, label: 'None (Solid)' },
                        { id: 'grid' as BgPatternStyle, label: 'Technical Grid' },
                        { id: 'dots' as BgPatternStyle, label: 'Isometric Dots' },
                        { id: 'diagonals' as BgPatternStyle, label: 'Diagonal Hairlines' },
                        { id: 'mesh' as BgPatternStyle, label: 'Horizon Mesh Glow' },
                      ]
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => updateAppearance({ bgPattern: p.id })}
                        className={`p-2.5 rounded-[6px] border text-left cursor-pointer ${
                          appearance.bgPattern === p.id
                            ? 'bg-[#222a33] border-[#0070F2] text-white font-semibold'
                            : 'bg-[#161c22] border-[#2e3742] text-[#9fb0c2]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2e3742]">
                  <div className="flex items-center justify-between mb-2">
                    <label className="font-semibold text-white">Pattern Overlay Opacity</label>
                    <span className="font-mono font-bold text-[#4db1ff] tabular-nums">
                      {appearance.bgOverlayOpacity}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={80}
                    step={5}
                    value={appearance.bgOverlayOpacity}
                    onChange={(e) => updateAppearance({ bgOverlayOpacity: Number(e.target.value) })}
                    className="w-full accent-[#0070F2] cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT STICKY PREVIEW COLUMN */}
        <div className="xl:col-span-5 xl:sticky xl:top-20 space-y-4">
          {/* Card 1: Miniature Sign-In Page Preview */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                Live Miniature Sign-In Page Preview
              </span>
              <span className="font-mono text-[10.5px] text-[#8fa1b3]">
                {appearance.loginLayout.toUpperCase()} · {appearance.themeMode.toUpperCase()}
              </span>
            </div>

            <div className="p-4">
              <div
                className="relative rounded-lg border overflow-hidden min-h-[250px] flex"
                style={{
                  backgroundColor: resolvedIsLight ? '#f3f5f8' : '#12171c',
                  borderColor: resolvedIsLight ? '#d2dbe4' : '#2e3742',
                  color: resolvedIsLight ? '#131e29' : '#eaecef',
                }}
              >
                {/* Pattern overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    ...getPatternCss(appearance.bgPattern, appearance.brandAccent, resolvedIsLight),
                    opacity: appearance.bgOverlayOpacity / 100,
                  }}
                />

                {appearance.loginLayout === 'split' ? (
                  <div className="relative z-10 grid grid-cols-12 w-full">
                    <div
                      className="col-span-5 p-4 flex flex-col justify-between border-r"
                      style={{
                        backgroundColor: appearance.leftMenuColor,
                        borderColor: resolvedIsLight ? '#d2dbe4' : '#2e3742',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {renderLogoBadge('w-7 h-7 text-[11px]')}
                        <div className="min-w-0">
                          <div
                            className="text-[11px] font-bold truncate"
                            style={{ color: 'var(--fiori-rail-text)' }}
                          >
                            {appearance.companyName}
                          </div>
                          <div
                            className="text-[9px] truncate"
                            style={{ color: 'var(--fiori-rail-muted)' }}
                          >
                            {appearance.menuTitle}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div
                          className="text-xs font-bold leading-snug"
                          style={{ color: 'var(--fiori-rail-text)' }}
                        >
                          {appearance.loginHeadline}
                        </div>
                        <p
                          className="text-[10px] mt-1 leading-relaxed line-clamp-3"
                          style={{ color: 'var(--fiori-rail-muted)' }}
                        >
                          {appearance.loginSubheadline}
                        </p>
                      </div>
                      <div
                        className="text-[9px] font-mono truncate mt-3"
                        style={{ color: 'var(--fiori-rail-muted)' }}
                      >
                        {appearance.loginFooterNotice}
                      </div>
                    </div>

                    <div className="col-span-7 p-4 flex flex-col justify-center space-y-2.5">
                      <div className="text-xs font-bold">Enterprise Sign In</div>
                      <div
                        className="h-7 rounded border px-2 flex items-center text-[10px] opacity-70"
                        style={{
                          backgroundColor: resolvedIsLight ? '#ffffff' : '#1c2228',
                          borderColor: resolvedIsLight ? '#cbd5e1' : '#2e3742',
                        }}
                      >
                        kasun.perera@perfectbusiness.lk
                      </div>
                      <div
                        className="h-7 rounded border px-2 flex items-center text-[10px] opacity-70"
                        style={{
                          backgroundColor: resolvedIsLight ? '#ffffff' : '#1c2228',
                          borderColor: resolvedIsLight ? '#cbd5e1' : '#2e3742',
                        }}
                      >
                        ••••••••••••
                      </div>
                      <div
                        className="py-1.5 px-3 rounded text-center text-[10.5px] font-semibold text-white fiori-keep-light-text"
                        style={{ backgroundColor: appearance.brandAccent }}
                      >
                        {appearance.loginCtaLabel}
                      </div>
                      {appearance.loginShowSso && (
                        <div
                          className="py-1 px-2 rounded text-center text-[10px] border"
                          style={{
                            borderColor: resolvedIsLight ? '#cbd5e1' : '#2e3742',
                          }}
                        >
                          Continue with SAP BTP IAS (SAML 2.0)
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 w-full p-5 flex items-center justify-center">
                    <div
                      className={`w-full max-w-[260px] p-4 rounded-lg border space-y-2.5 ${
                        appearance.loginLayout === 'minimal' ? 'border-transparent shadow-none' : 'shadow-md'
                      }`}
                      style={{
                        backgroundColor:
                          appearance.loginLayout === 'minimal'
                            ? 'transparent'
                            : resolvedIsLight
                            ? '#ffffff'
                            : '#1c2228',
                        borderColor:
                          appearance.loginLayout === 'minimal'
                            ? 'transparent'
                            : resolvedIsLight
                            ? '#d2dbe4'
                            : '#2e3742',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {renderLogoBadge('w-7 h-7 text-[11px]')}
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{appearance.companyName}</div>
                          <div className="text-[10px] opacity-70 truncate">{appearance.loginHeadline}</div>
                        </div>
                      </div>
                      <div
                        className="h-7 rounded border px-2 flex items-center text-[10px] opacity-70"
                        style={{
                          backgroundColor: resolvedIsLight ? '#ffffff' : '#12171c',
                          borderColor: resolvedIsLight ? '#cbd5e1' : '#2e3742',
                        }}
                      >
                        User ID / Corporate Email
                      </div>
                      <div
                        className="py-1.5 px-3 rounded text-center text-[10.5px] font-semibold text-white fiori-keep-light-text"
                        style={{ backgroundColor: appearance.brandAccent }}
                      >
                        {appearance.loginCtaLabel}
                      </div>
                      {appearance.loginShowSso && (
                        <div
                          className="py-1 px-2 rounded text-center text-[10px] border"
                          style={{ borderColor: resolvedIsLight ? '#cbd5e1' : '#2e3742' }}
                        >
                          SAP BTP IAS Single Sign-On
                        </div>
                      )}
                      <div className="text-[9px] text-center opacity-60 pt-1">
                        {appearance.loginFooterNotice}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: Live Sample Controls */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-white">Live Sample Controls</h3>
              <span className="font-mono text-[11px] text-[#8fa1b3]">
                Scale {appearance.fontScalePct}% · {appearance.brandAccent}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                className="px-3.5 py-1.5 text-xs font-medium text-white rounded-[6px] fiori-keep-light-text cursor-pointer"
                style={{ backgroundColor: appearance.brandAccent }}
              >
                Primary
              </button>
              <button
                type="button"
                className="px-3.5 py-1.5 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer"
              >
                Secondary
              </button>
              <ObjectStatus label="Approved UD" tone="positive" />
              <ObjectStatus label="AQL LOCKED" tone="negative" />
            </div>

            <div className="pt-3 border-t border-[#2e3742] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#8fa1b3]">
                <span>Hidden Menu Items: {appearance.hiddenMenuScreens.length}</span>
                <span>Required Admin Locked: {REQUIRED_ADMIN_SCREENS.length}</span>
              </div>
              <div className="w-full h-2 bg-[#12171c] rounded-[3px] overflow-hidden border border-[#2e3742]">
                <div
                  className="h-full transition-all"
                  style={{ width: '74%', backgroundColor: appearance.brandAccent }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar with Dirty State Indicator */}
      <div className="fixed bottom-4 left-4 right-4 lg:left-[292px] lg:right-6 z-30">
        <div className="max-w-[1392px] mx-auto bg-[#161c22] border border-[#2e3742] rounded-lg px-4 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs">
            <ObjectStatus
              label={isAppearanceDirty ? 'UNSAVED DRAFT (LIVE PREVIEW)' : 'SAVED FOR EVERYONE'}
              tone={isAppearanceDirty ? 'warning' : 'positive'}
            />
            <span className="text-[#9fb0c2] hidden sm:inline">
              {isAppearanceDirty
                ? 'Theme, accent, scale & menu visibility are previewing live across the shell.'
                : `Last published ${appearance.lastSavedAt ?? 'today'} by ${appearance.lastSavedBy ?? 'Admin'}.`}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={discardAppearanceChanges}
              disabled={!isAppearanceDirty}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-[6px] border whitespace-nowrap ${
                isAppearanceDirty
                  ? 'bg-[#232b33] hover:bg-[#2c3640] text-white border-[#2e3742] cursor-pointer'
                  : 'bg-[#1c2228] text-[#6f8295] border-[#2e3742] cursor-not-allowed'
              }`}
            >
              Discard
            </button>
            <button
              type="button"
              onClick={saveAppearanceForEveryone}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white rounded-[6px] cursor-pointer whitespace-nowrap fiori-keep-light-text"
              style={{ backgroundColor: appearance.brandAccent }}
            >
              <Save className="w-3.5 h-3.5" />
              Save for everyone
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
