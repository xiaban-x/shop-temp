import React from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

const LanguageSwitcher: React.FC = () => {
    const { locales, locale, pathname, query, asPath } = useRouter()

    return (
        <div className="locale-switcher">
            {locales?.map((item) => (
                <Link
                    href={{ pathname, query }}
                    as={asPath}
                    locale={item}
                    key={item}
                >
                    <div className="switcher-item">{item}</div>
                </Link>
            ))}
        </div>
    )
}

export default LanguageSwitcher
