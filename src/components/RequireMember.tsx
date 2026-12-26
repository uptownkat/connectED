import { Outlet } from 'react-router-dom'
import { useApp } from '../context/app-context'
import { MemberGate } from './MemberGate'

export function RequireMember() {
  const { signedIn } = useApp()
  if (!signedIn) return <MemberGate />
  return <Outlet />
}
