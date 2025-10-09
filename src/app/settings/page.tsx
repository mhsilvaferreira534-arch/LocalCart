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

export default function SettingsPage() {
  const { setTheme, theme } = useTheme()
  const { language, setLanguage, t } = useLanguage();
  const { toast } = useToast()

  const [selectedTheme, setSelectedTheme] = useState(theme)
  const [selectedLanguage, setSelectedLanguage] = useState(language)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setSelectedTheme(theme)
    setSelectedLanguage(language)
  }, [theme, language])

  const handleSaveChanges = () => {
    if (selectedTheme) {
      setTheme(selectedTheme)
    }
    if (selectedLanguage) {
      setLanguage(selectedLanguage as "en" | "pt-br" | "pt-pt" | "es" | "de" | "zh" | "ja" | "ko" | "ru" | "th");
    }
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
        
        <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>{t('settings.save_button')}</Button>
        </div>
      </div>
    </div>
  )
}
