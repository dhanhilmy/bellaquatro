import {DashboardIcon} from '@sanity/icons'
import type {Tool} from 'sanity'
import {Dashboard} from './Dashboard'

export const dashboardTool: Tool = {
  name: 'dashboard',
  title: 'Dashboard',
  icon: DashboardIcon,
  component: Dashboard,
}
