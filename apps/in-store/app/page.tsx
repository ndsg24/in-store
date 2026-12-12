import { designMetadata } from '@shop/storefront/shared/designs/metadata';
import { StoreStructuredData } from '@shop/storefront/runtime/store-structured-data';
import { Landing } from '../src/views/proposals/landing';

export const generateMetadata = () => designMetadata('in-store');

export default function Home() {
  return (
    <>
      <StoreStructuredData design="in-store" includeQuestions={false} />
      <Landing />
    </>
  );
}
