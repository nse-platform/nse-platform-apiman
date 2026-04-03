import React from 'react';
import { useParams } from 'react-router-dom';
import { PagePlaceholder } from './PagePlaceholder';

export const ApiDetailsPage: React.FC = () => {
  const { orgId, apiId } = useParams();

  return (
    <PagePlaceholder
      title="API Details"
      description={`对应原 MarketplaceApiDetailsComponent。当前路由参数：orgId=${orgId ?? '-'}, apiId=${apiId ?? '-'}`}
    />
  );
};
