import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import { useLang } from "@/context/LanguageContext";

export default function GalleryPage() {
    const { t } = useLang();
    const g = t.gallery;
    return (
        <>
            <Seo title={g.seo.title} description={g.seo.desc} path="/gallery" />
            <PageHero eyebrow={g.hero.eyebrow} title={g.hero.title} lede={g.hero.lede} img={9} crumbs={[{ label: t.nav.gallery }]} />
            <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8" data-testid="gallery-page">
                <GalleryGrid />
            </section>
        </>
    );
}
