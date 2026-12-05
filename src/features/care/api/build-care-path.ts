export function buildCarePath(petId: string, resource: string): string {
    return `/pets/${encodeURIComponent(petId)}/care/${resource}`;
}
