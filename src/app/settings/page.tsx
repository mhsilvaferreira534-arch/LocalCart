
"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { useLanguage } from "@/context/language-context"
import { useAccessibility } from "@/context/accessibility-context"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"

function hexToHsl(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return '0 0% 0%';

    let r = parseInt(result[1], 16) / 255;
    let g = parseInt(result[2], 16) / 255;
    let b = parseInt(result[3], 16) / 255;

    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return `${h} ${s}% ${l}%`;
}

function hslToHex(hsl: string): string {
  const [h, s, l] = hsl.split(' ').map(val => parseFloat(val.replace('%', '')));
  
  const sDecimal = s / 100;
  const lDecimal = l / 100;

  let c = (1 - Math.abs(2 * lDecimal - 1)) * sDecimal;
  let x = c * (1 - Math.abs((h / 60) % 2 - 1));
  let m = lDecimal - c/2;
  let r = 0, g = 0, b = 0;

  if (0 <= h && h < 60) {
    r = c; g = x; b = 0;
  } else if (60 <= h && h < 120) {
    r = x; g = c; b = 0;
  } else if (120 <= h && h < 180) {
    r = 0; g = c; b = x;
  } else if (180 <= h && h < 240) {
    r = 0; g = x; b = c;
  } else if (240 <= h && h < 300) {
    r = x; g = 0; b = c;
  } else if (300 <= h && h < 360) {
    r = c; g = 0; b = x;
  }
  
  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  const toHex = (c: number) => ('0' + c.toString(16)).slice(-2);

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}


export default function SettingsPage() {
  const { setTheme, theme } = useTheme()
  const { language, setLanguage, t } = useLanguage();
  const { 
    accessibilityTheme, setAccessibilityTheme, 
    fontSize, setFontSize, 
    reduceMotion, setReduceMotion,
    primaryColor, setPrimaryColor,
    accentColor, setAccentColor
  } = useAccessibility();
  const { toast } = useToast()

  const [selectedTheme, setSelectedTheme] = useState(theme)
  const [selectedLanguage, setSelectedLanguage] = useState(language)
  const [selectedAccessibilityTheme, setSelectedAccessibilityTheme] = useState(accessibilityTheme)
  const [selectedFontSize, setSelectedFontSize] = useState(fontSize);
  const [selectedReduceMotion, setSelectedReduceMotion] = useState(reduceMotion);
  const [selectedPrimaryColor, setSelectedPrimaryColor] = useState(hslToHex(primaryColor));
  const [selectedAccentColor, setSelectedAccentColor] = useState(hslToHex(accentColor));
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setSelectedTheme(theme)
    setSelectedLanguage(language)
    setSelectedAccessibilityTheme(accessibilityTheme)
    setSelectedFontSize(fontSize);
    setSelectedReduceMotion(reduceMotion);
    setSelectedPrimaryColor(hslToHex(primaryColor));
    setSelectedAccentColor(hslToHex(accentColor));
  }, [theme, language, accessibilityTheme, fontSize, reduceMotion, primaryColor, accentColor])

  const handleSaveChanges = () => {
    if (selectedTheme) setTheme(selectedTheme)
    if (selectedLanguage) setLanguage(selectedLanguage as "en" | "pt-br" | "pt-pt" | "es" | "de" | "zh" | "ja" | "ko" | "ru" | "th");
    if (selectedAccessibilityTheme) setAccessibilityTheme(selectedAccessibilityTheme)
    if (selectedFontSize) setFontSize(selectedFontSize);
    if (selectedReduceMotion !== undefined) setReduceMotion(selectedReduceMotion);
    if (selectedPrimaryColor) setPrimaryColor(hexToHsl(selectedPrimaryColor));
    if (selectedAccentColor) setAccentColor(hexToHsl(selectedAccentColor));
    
    toast({
      title: t('settings.saved_title'),
      description: t('settings.saved_desc'),
    })
  }
  
  if (!mounted) {
    return (
        <div className="container mx-auto max-w-4xl px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">{t('settings.title')}</h1>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.appearance_title')}</CardTitle>
                        <CardDescription>
                            {t('settings.appearance_desc')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="theme">{t('settings.theme')}</Label>
                            <Skeleton className="h-10 w-[180px]" />
                        </div>
                         <div className="flex items-center justify-between">
                            <Label htmlFor="primary-color">{t('settings.primary_color')}</Label>
                            <Skeleton className="h-10 w-24" />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="accent-color">{t('settings.accent_color')}</Label>
                            <Skeleton className="h-10 w-24" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.language_title')}</CardTitle>
                        <CardDescription>
                            {t('settings.language_desc')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <div className="flex items-center justify-between">
                            <Label htmlFor="language">{t('settings.language')}</Label>
                            <Skeleton className="h-10 w-[180px]" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.accessibility.title')}</CardTitle>
                        <CardDescription>
                            {t('settings.accessibility.description')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <div className="flex items-center justify-between">
                            <Label htmlFor="language">{t('settings.accessibility.colorblind_mode')}</Label>
                            <Skeleton className="h-10 w-[180px]" />
                        </div>
                        <div className="flex items-center justify-between">
                          <Label htmlFor="font-size">{t('settings.accessibility.font_size')}</Label>
                          <Skeleton className="h-10 w-[180px]" />
                        </div>
                        <div className="flex items-center justify-between">
                          <Label htmlFor="reduce-motion">{t('settings.accessibility.reduce_motion')}</Label>
                          <Skeleton className="h-6 w-11 rounded-full" />
                        </div>
                    </CardContent>
                </Card>
                <div className="flex justify-end">
                    <Button disabled>{t('settings.save_button')}</Button>
                </div>
            </div>
        </div>
    )
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">{t('settings.title')}</h1>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('settings.appearance_title')}</CardTitle>
            <CardDescription>
              {t('settings.appearance_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="theme">{t('settings.theme')}</Label>
              <Select onValueChange={setSelectedTheme} value={selectedTheme}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t('settings.select_theme')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">{t('settings.light')}</SelectItem>
                  <SelectItem value="dark">{t('settings.dark')}</SelectItem>
                  <SelectItem value="system">{t('settings.system')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
                <Label htmlFor="primary-color">{t('settings.primary_color')}</Label>
                <div className="relative">
                    <Input 
                        id="primary-color"
                        type="color" 
                        value={selectedPrimaryColor}
                        onChange={(e) => setSelectedPrimaryColor(e.target.value)}
                        className="w-24 h-10 p-1"
                    />
                </div>
            </div>
             <div className="flex items-center justify-between">
                <Label htmlFor="accent-color">{t('settings.accent_color')}</Label>
                <div className="relative">
                    <Input 
                        id="accent-color"
                        type="color" 
                        value={selectedAccentColor}
                        onChange={(e) => setSelectedAccentColor(e.target.value)}
                        className="w-24 h-10 p-1"
                    />
                </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('settings.language_title')}</CardTitle>
            <CardDescription>
              {t('settings.language_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <Label htmlFor="language">{t('settings.language')}</Label>
               <Select onValueChange={setSelectedLanguage} value={selectedLanguage}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t('settings.select_language')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="pt-br">Português (Brasil)</SelectItem>
                  <SelectItem value="pt-pt">Português (Portugal)</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="zh">中文</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                  <SelectItem value="ko">한국어</SelectItem>
                  <SelectItem value="ru">Русский</SelectItem>
                  <SelectItem value="th">ไทย</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>{t('settings.accessibility.title')}</CardTitle>
            <CardDescription>
              {t('settings.accessibility.description')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="accessibility-theme">{t('settings.accessibility.colorblind_mode')}</Label>
               <Select onValueChange={setSelectedAccessibilityTheme} value={selectedAccessibilityTheme}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t('settings.accessibility.select_theme')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">{t('settings.accessibility.default')}</SelectItem>
                  <SelectItem value="protanopia">{t('settings.accessibility.protanopia')}</SelectItem>
                  <SelectItem value="deuteranopia">{t('settings.accessibility.deuteranopia')}</SelectItem>
                  <SelectItem value="tritanopia">{t('settings.accessibility.tritanopia')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <Label htmlFor="font-size">{t('settings.accessibility.font_size')} ({selectedFontSize}%)</Label>
              <Slider
                id="font-size"
                min={80}
                max={120}
                step={10}
                value={[selectedFontSize]}
                onValueChange={(value) => setSelectedFontSize(value[0])}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="reduce-motion">{t('settings.accessibility.reduce_motion')}</Label>
              <Switch
                id="reduce-motion"
                checked={selectedReduceMotion}
                onCheckedChange={setSelectedReduceMotion}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>{t('settings.save_button')}</Button>
        </div>
      </div>
    </div>
  )
}
