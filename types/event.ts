export type QualityEvent = {
    id?: number
    title: string
    description: string
    severity: string
    status: string
    synced?: boolean
    createdAt: number
    isDraft?: boolean
}