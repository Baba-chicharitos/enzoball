import '@adonisjs/inertia/types'

import type React from 'react'
import type { Prettify } from '@adonisjs/core/types/common'

type ExtractProps<T> =
  T extends React.FC<infer Props>
    ? Prettify<Omit<Props, 'children'>>
    : T extends React.Component<infer Props>
      ? Prettify<Omit<Props, 'children'>>
      : never

declare module '@adonisjs/inertia/types' {
  export interface InertiaPages {
    'admin': ExtractProps<(typeof import('../../inertia/pages/admin.tsx'))['default']>
    'auth/form': ExtractProps<(typeof import('../../inertia/pages/auth/form.tsx'))['default']>
    'booking': ExtractProps<(typeof import('../../inertia/pages/booking.tsx'))['default']>
    'errors/not_found': ExtractProps<(typeof import('../../inertia/pages/errors/not_found.tsx'))['default']>
    'errors/server_error': ExtractProps<(typeof import('../../inertia/pages/errors/server_error.tsx'))['default']>
    'messages': ExtractProps<(typeof import('../../inertia/pages/messages.tsx'))['default']>
    'player': ExtractProps<(typeof import('../../inertia/pages/player.tsx'))['default']>
    'public': ExtractProps<(typeof import('../../inertia/pages/public.tsx'))['default']>
  }
}
