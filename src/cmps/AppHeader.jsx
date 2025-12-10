import { NavLink } from 'react-router-dom'
import { useOnlineStatus } from '../hooks/useOnlineStatus'
import { Trans, useTranslation } from 'react-i18next'

export function AppHeader() {
    const isOnline = useOnlineStatus()
    const { t, i18n } = useTranslation()

    const lngs = {
        en: { nativeName: 'English' },
        es: { nativeName: 'Spanish' },
    }

    return (
        <section className="app-header">
            <section className="nav-wrapper flex justify-between align-center">
                <nav>
                    <NavLink to="/">{t('home')}</NavLink>|
                    <NavLink to="/toy">{t('toys')}</NavLink>|
                    <NavLink to="/dashboard">{t('dashboard')}</NavLink>|
                    <NavLink to="/about">{t('about')}</NavLink>
                </nav>
                <div className="i18-wrapper">
                    <Trans i18nKey="i18"></Trans>
                    {Object.keys(lngs).map(lng => (
                        <button
                            key={lng}
                            className="btn"
                            onClick={() => i18n.changeLanguage(lng)}
                            disabled={i18n.resolvedLanguage === lng}
                        >
                            {lngs[lng].nativeName}
                        </button>
                    ))}
                </div>
            </section>
            <section className="bottom flex justify-between">
                <div className="logo">Mister Toy</div>
                <p>
                    {isOnline ? `✅ ${t('online')}` : `❌ ${t('disconnected')}`}
                </p>
            </section>
        </section>
    )
}
