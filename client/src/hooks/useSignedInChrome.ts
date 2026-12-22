import { useContext, useLayoutEffect, useRef } from 'react'
import {
  SignedInChromeContext,
  type SignedInChrome,
} from '../components/Home/shared/signedInChromeContext'

export function useSignedInChrome(chrome: SignedInChrome) {
  const setChrome = useContext(SignedInChromeContext)
  const onAddRef = useRef(chrome.onAdd)
  const canAdd = chrome.onAdd != null

  useLayoutEffect(() => {
    onAddRef.current = chrome.onAdd
    if (!setChrome) return
    setChrome({
      activeKey: chrome.activeKey,
      focusLabel: chrome.focusLabel,
      focusYear: chrome.focusYear,
      focusMonth: chrome.focusMonth,
      focusReady: chrome.focusReady,
      onAdd: canAdd ? () => onAddRef.current?.() : undefined,
    })
  }, [
    setChrome,
    chrome.activeKey,
    chrome.focusLabel,
    chrome.focusYear,
    chrome.focusMonth,
    chrome.focusReady,
    chrome.onAdd,
    canAdd,
  ])
}
