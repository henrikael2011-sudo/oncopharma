import { EducationCard } from '../../../../components/care/Education';
export default async function Page({ params }: { params: Promise<{ tipo: string }> }) { const { tipo } = await params; return <EducationCard id={tipo} />; }
