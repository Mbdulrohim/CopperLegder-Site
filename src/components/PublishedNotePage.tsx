import notes from '../content/notes.json';
const date = (value: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T12:00:00Z`));
export function PublishedNotePage({ path }: { path: string }) {
 const note = notes.find(entry => path === `/notes/${entry.slug}/`);
 if (!note) return null;
 return <article className="px-5 sm:px-10 pt-16 pb-24"><div className="max-w-7xl mx-auto">
 <a href="/notes/" className="text-[#78716c] underline">Back to Notes</a>
 <header className="mt-12 max-w-5xl"><h1 className="font-editorial text-5xl sm:text-7xl leading-[1.05] tracking-tight">{note.title}</h1>
 <p className="mt-8 text-xl leading-relaxed max-w-3xl text-[#57534e]">{note.description}</p>
 <p className="mt-6 text-sm text-[#78716c]">By {note.author} · Published <time dateTime={note.published}>{date(note.published)}</time></p>
 <p className="mt-2 text-sm text-[#78716c]">Editorial date: <time dateTime={note.editorialDate}>{date(note.editorialDate)}</time></p></header>
 <div className="mt-16 max-w-[720px] mx-auto article-copy">{note.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></section>)}
 <h2>Related notes</h2><ul>{note.related.map(slug => {const other=notes.find(entry=>entry.slug===slug);return other ? <li key={slug}><a href={`/notes/${slug}/`}>{other.title}</a></li> : null;})}<li><a href="/notes/software-should-follow-the-business/">Software should follow the business</a></li></ul>
 {note.sources.length > 0 && <><h2>Further reading</h2><ul>{note.sources.map(url=><li key={url}><a href={url} rel="noopener noreferrer">{new URL(url).hostname}: {url.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ')}</a></li>)}</ul></>}
 <h2>Discuss your software project</h2><p><a href="/capabilities/">Explore Copper Ledger’s capabilities</a>, <a href="/work/">see our work</a> or <a href="/contact/">talk to the team about your requirements</a>.</p>
 </div></div></article>;
}
