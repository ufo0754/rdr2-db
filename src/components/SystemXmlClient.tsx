"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackGoal } from "@/components/AnalyticsEvents";

type VramTier = "4" | "6" | "8" | "12" | "16";
type ResolutionTier = "1080p" | "1440p" | "4k";
type ApiChoice = "kSettingAPI_Vulkan" | "kSettingAPI_DX12";
type PresetMode = "max_fps" | "balanced" | "quality";

export function SystemXmlClient() {
  const [vram, setVram] = useState<VramTier>("8");
  const [res, setRes] = useState<ResolutionTier>("1440p");
  const [api, setApi] = useState<ApiChoice>("kSettingAPI_Vulkan");
  const [mode, setMode] = useState<PresetMode>("balanced");
  const [copied, setCopied] = useState("");
  const [manual, setManual] = useState(false);

  const xml = useMemo(() => {
    const tex =
      vram === "4"
        ? "kSettingLevel_Medium"
        : vram === "6"
          ? "kSettingLevel_High"
          : "kSettingLevel_Ultra";
    const vol = mode === "max_fps" ? "kSettingLevel_Low" : mode === "balanced" ? "kSettingLevel_Medium" : "kSettingLevel_High";
    const shadow = mode === "quality" && vram !== "4" ? "kSettingLevel_High" : "kSettingLevel_Medium";
    const water = mode === "max_fps" ? "kSettingLevel_Low" : "kSettingLevel_Medium";
    const screenW = res === "1080p" ? 1920 : res === "1440p" ? 2560 : 3840;
    const screenH = res === "1080p" ? 1080 : res === "1440p" ? 1440 : 2160;
    const dlss = mode === "max_fps" ? "kSettingLevel_Performance" : mode === "balanced" ? "kSettingLevel_Quality" : "kSettingLevel_Off";

    return `<?xml version="1.0" encoding="UTF-8"?>
<rage__fwuiSystemSettingsCollection>
  <graphics>
    <textureQuality>${tex}</textureQuality>
    <shadowQuality>${shadow}</shadowQuality>
    <farShadowQuality>kSettingLevel_Low</farShadowQuality>
    <reflectionQuality>${mode === "quality" ? "kSettingLevel_Medium" : "kSettingLevel_Low"}</reflectionQuality>
    <waterQuality>${water}</waterQuality>
    <volumetricsQuality>${vol}</volumetricsQuality>
    <particleLightingQuality>kSettingLevel_Medium</particleLightingQuality>
    <ambientOcclusion>kSettingLevel_Medium</ambientOcclusion>
    <lightingQuality>kSettingLevel_Medium</lightingQuality>
    <grassLod value="${mode === "max_fps" ? "1.000000" : mode === "balanced" ? "2.000000" : "3.000000"}" />
    <treeQuality>${mode === "quality" ? "kSettingLevel_High" : "kSettingLevel_Medium"}</treeQuality>
    <dlssIndex value="${dlss === "kSettingLevel_Off" ? "0" : "1"}" />
  </graphics>
  <advancedGraphics>
    <API>${api}</API>
    <asyncComputeEnabled value="${api === "kSettingAPI_Vulkan" ? "true" : "false"}" />
    <volumetricsRaymarchQuality>${vol}</volumetricsRaymarchQuality>
    <volumetricsLightingQuality>${vol}</volumetricsLightingQuality>
    <nearVolumetricsResolution>${vol}</nearVolumetricsResolution>
    <farVolumetricsResolution>${vol}</farVolumetricsResolution>
    <waterReflectionRes>${water}</waterReflectionRes>
    <waterRefractionRes>kSettingLevel_Medium</waterRefractionRes>
    <waterPhysics value="${mode === "max_fps" ? "1" : "2"}" />
    <softShadows>${shadow}</softShadows>
    <treeTessellationEnabled value="false" />
  </advancedGraphics>
  <video>
    <screenWidth value="${screenW}" />
    <screenHeight value="${screenH}" />
    <maxTexUpgradesPerFrame value="5" />
  </video>
</rage__fwuiSystemSettingsCollection>`;
  }, [vram, res, api, mode]);

  const copyXml = async () => {
    try {
      await navigator.clipboard.writeText(xml);
      setManual(false);
      setCopied(xml);
      trackGoal("system_xml_copied");
      setTimeout(() => setCopied(""), 1800);
    } catch {
      setManual(true);
    }
  };

  return (
    <section
      className="space-y-5 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>GPU VRAM</span>
          <select
            data-track="xml_vram"
            value={vram}
            onChange={(e) => setVram(e.target.value as VramTier)}
            className="h-10 w-full rounded-lg border px-2.5 text-sm"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
          >
            <option value="4">4 GB</option>
            <option value="6">6 GB</option>
            <option value="8">8 GB</option>
            <option value="12">12 GB</option>
            <option value="16">16 GB+</option>
          </select>
        </label>

        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Resolution</span>
          <select
            data-track="xml_res"
            value={res}
            onChange={(e) => setRes(e.target.value as ResolutionTier)}
            className="h-10 w-full rounded-lg border px-2.5 text-sm"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
          >
            <option value="1080p">1920 × 1080</option>
            <option value="1440p">2560 × 1440</option>
            <option value="4k">3840 × 2160</option>
          </select>
        </label>

        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Graphics API</span>
          <select
            data-track="xml_api"
            value={api}
            onChange={(e) => setApi(e.target.value as ApiChoice)}
            className="h-10 w-full rounded-lg border px-2.5 text-sm"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
          >
            <option value="kSettingAPI_Vulkan">Vulkan (Recommended)</option>
            <option value="kSettingAPI_DX12">DirectX 12</option>
          </select>
        </label>

        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Target Priority</span>
          <select
            data-track="xml_mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as PresetMode)}
            className="h-10 w-full rounded-lg border px-2.5 text-sm"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
          >
            <option value="max_fps">Max FPS</option>
            <option value="balanced">Balanced (HUB-style)</option>
            <option value="quality">High Quality</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: "var(--ap-muted)" }}>
        <span className="break-all">
          File: <code>Documents\Rockstar Games\Red Dead Redemption 2\Settings\system.xml</code>
        </span>
        <button
          type="button"
          data-track="copy_system_xml" aria-live="polite"
          onClick={copyXml}
          className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          {copied === xml ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied === xml ? "Copied XML" : "Copy system.xml"}
        </button>
      </div>

      {manual && <p role="status">Clipboard unavailable. Select the preview below and copy it manually.</p>}
      <pre tabIndex={0} aria-label="system.xml preview"
        className="max-h-80 overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
        style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
      >
        {xml}
      </pre>
    </section>
  );
}
