import { Languages } from 'lucide-react'
import { INDIAN_LANGUAGES } from '../../i18n/languages'
import { useStore } from '../../store/useStore'
import Select from '../ui/Select'

export default function LanguageSelector({ variant = 'card' }) {
  const { language, setLanguage, toast } = useStore()
  const current = INDIAN_LANGUAGES.find((item) => item.code === language) || INDIAN_LANGUAGES[0]

  const onChange = (event) => {
    const next = event.target.value
    const picked = INDIAN_LANGUAGES.find((item) => item.code === next)
    setLanguage(next)
    toast(`Language changed to ${picked?.name || next}`)
  }

  return (
    <div className={`language-selector-row language-selector-${variant}`}>
      <div className="language-selector-label">
        <i><Languages size={17} /></i>
        <span>
          <strong>App Language</strong>
          <small data-no-translate="true">{current.native} ({current.name})</small>
        </span>
      </div>
      <Select
        aria-label="Select app language"
        value={language}
        onChange={onChange}
        data-no-translate="true"
      >
        {INDIAN_LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.native} ({lang.name})
          </option>
        ))}
      </Select>
    </div>
  )
}
