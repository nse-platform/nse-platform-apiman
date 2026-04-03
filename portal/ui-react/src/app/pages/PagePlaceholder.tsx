import React from 'react';
import { Card, CardBody, CardTitle } from '@patternfly/react-core';

interface PagePlaceholderProps {
  title: string;
  description: string;
}

export const PagePlaceholder: React.FC<PagePlaceholderProps> = ({ title, description }) => (
  <Card isCompact>
    <CardTitle>{title}</CardTitle>
    <CardBody>{description}</CardBody>
  </Card>
);
