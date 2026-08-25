import Link from "next/link"
import { AfaqMark } from "@/components/afaq/afaq-mark"

export function SiteFooter() {
    return (
        <footer className="w-full border-t bg-background py-12 text-foreground transition-colors">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">

                    {/* قسم الشعار والتعريف */}
                    <div className="space-y-4 md:col-span-1">
                        <div className="flex items-center gap-2">
                            <AfaqMark className="h-7 w-7 text-primary" />
                            <span className="text-xl font-bold tracking-tight">آفاق</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            منصة تجمع بين الموهوبين وفرص العمل المناسبة، لتمكين المحترفين والشركات من التطور والنمو.
                        </p>
                    </div>

                    {/* روابط للباحثين عن عمل */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">
                            للباحثين عن عمل
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/jobs" className="hover:text-primary transition-colors">
                                    تصفح الوظائف
                                </Link>
                            </li>
                            <li>
                                <Link href="/talents" className="hover:text-primary transition-colors">
                                    دليل المواهب
                                </Link>
                            </li>
                            <li>
                                <Link href="/dashboard" className="hover:text-primary transition-colors">
                                    لوحة التحكم
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* روابط لأصحاب العمل */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">
                            لأصحاب العمل
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/post-job" className="hover:text-primary transition-colors">
                                    إضافة فرصة عمل
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="hover:text-primary transition-colors">
                                    باقات الأسعار
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* الدعم والروابط القانونية */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">
                            الدعم والشروط
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/about" className="hover:text-primary transition-colors">
                                    عن آفاق
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="hover:text-primary transition-colors">
                                    سياسة الخصوصية
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="hover:text-primary transition-colors">
                                    شروط الاستخدام
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* الحقوق والأجزاء السفلية */}
                <div className="mt-8 border-t pt-6 flex flex-col items-center justify-between gap-4 md:flex-row text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} آفاق. جميع الحقوق محفوظة.</p>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="hover:underline">الخصوصية</Link>
                        <Link href="/terms" className="hover:underline">الشروط</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}