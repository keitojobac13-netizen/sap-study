import type { Metadata } from 'next';
import { sharingMetadata } from '@/app/_lib/page-metadata';
import CareerHubPage from '@/app/_components/CareerHubPage';
import { BASE_URL, careerPath } from '@/app/_lib/routes';

const TITLE = 'SAPのキャリアガイド｜働き方・会社選び・資格・英語 | SAP学習ポータル';
const DESCRIPTION =
  'SAPの仕事に就きたい人、SAPの経験を次の仕事に活かしたい人向けに、SAPコンサルと社内SEの違い、年収とフリーランスの単価、会社の選び方、認定資格、英語の記事を状況別にまとめました。';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${careerPath()}` },
  ...sharingMetadata({ lang: 'ja', path: careerPath(), title: TITLE, description: DESCRIPTION }),
};

export default function Page() {
  return <CareerHubPage />;
}
