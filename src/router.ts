// Generouted, changes to this file will be overridden
/* eslint-disable */

import { components, hooks, utils } from '@generouted/react-router/client'

export type Path =
  | `/`
  | `/admin/users`
  | `/admin/users/add`
  | `/admin/users/edit/:id`
  | `/business-trip`
  | `/dashboard`
  | `/reimburse-list`

export type Params = {
  '/admin/users/edit/:id': { id: string }
}

export type ModalPath = never

export const { Link, Navigate } = components<Path, Params>()
export const { useModals, useNavigate, useParams } = hooks<Path, Params, ModalPath>()
export const { redirect } = utils<Path, Params>()
