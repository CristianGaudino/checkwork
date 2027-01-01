import { Container, Section } from '@/components/ui/Container';
import { PageHead } from '@/components/ui/PageHead';

export type LegalSection = [title: string, body: React.ReactNode];

/** A legal page: its heading, the date it last changed, and titled sections. A string is one paragraph; an array is a list. */
export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
    return (
        <>
            <PageHead title={title} lead={`Last updated ${updated}.`} />
            <Section>
                {/* The same left edge as the heading: the page's container, with the text kept to a readable width inside it */}
                <Container>
                    <div className="grid max-w-prose grid-cols-[minmax(0,1fr)] gap-8">
                        {sections.map(([heading, body]) => (
                            <div key={heading} className="grid gap-2">
                                <h2 className="font-display text-2xl font-semibold">{heading}</h2>
                                {Array.isArray(body) ? (
                                    <ul className="grid list-disc gap-2 pl-5 text-fg-muted">{body.map((item, i) => <li key={i}>{item}</li>)}</ul>
                                ) : (
                                    <p className="text-fg-muted">{body}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
