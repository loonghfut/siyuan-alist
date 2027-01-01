export function isUrlContained(targetUrl: string, standardUrl: string): boolean {
    try {
        const target = new URL(targetUrl);
        const standard = new URL(standardUrl);
        return (
            target.protocol === standard.protocol &&
            target.hostname === standard.hostname &&
            target.pathname.startsWith(standard.pathname)
        );
    } catch {
        return false;
    }
}

export function encodePathSegments(filePath: string): string {
    return filePath
        .split('/')
        .map((segment) =>
            encodeURIComponent(segment).replace(/[()']/g, (ch) =>
                '%' + ch.charCodeAt(0).toString(16).toUpperCase(),
            ),
        )
        .join('/');
}

export function buildAlistUrl(
    baseUrl: string,
    filePath: string,
    options?: { direct?: boolean; sign?: string },
): string {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    const normalizedPath = filePath.startsWith('/') ? filePath : '/' + filePath;
    const prefix = options?.direct ? '/d' : '';
    const query = options?.sign ? `?sign=${options.sign}` : '';
    return `${cleanBase}${prefix}${encodePathSegments(normalizedPath)}${query}`;
}

export function getFileNameFromUrl(url: string, decode = false): string {
    const parsedUrl = new URL(url);
    const fileName = parsedUrl.pathname.split('/').pop() || '';
    return decode ? decodeURIComponent(fileName) : fileName;
}

export function getPathFromUrl(url: string): string {
    const parsedUrl = new URL(url);
    let pathname = decodeURIComponent(parsedUrl.pathname);
    if (pathname.startsWith('/d/')) {
        pathname = pathname.substring(2);
    }
    return pathname.substring(0, pathname.lastIndexOf('/'));
}
