import React from 'react';

import { Button } from '../../ui/button';
import FeatureCard from '../../ui/cards';
import Header from '../../ui/headers';

export default function Features() {
  return (
    <div className="flex w-full flex-col items-center justify-center bg-primary px-4 md:px-8 lg:px-16">
      <Header
        heading="Features"
        title="Comprehensive security analysis for modern web applications."
        content="Analyze websites and GitHub repositories to detect dependencies, vulnerabilities, and security risks."
      >
        <Button className="mt-4 w-fit rounded-full bg-background-3 p-6 text-lg text-text-2 shadow-md shadow-background-3 transition-transform duration-100">
          Run a Security Scan
        </Button>
      </Header>

      <div className="*:my-8 md:*:my-16 lg:*:my-24">
        <FeatureCard
          side="left"
          image="/ui/features/1.png"
          title="Website Dependency Scanner"
          description="Automatically detect third-party libraries, frameworks, and external resources used by any public website."
          tags={['JS Libraries', 'CDN Usage', 'Frameworks']}
        />
        <FeatureCard
          side="right"
          image="/ui/features/2.png"
          title="Vulnerability Detection & Risk Analysis"
          description="Identify outdated packages, known vulnerabilities, and security risks using trusted open-source databases."
          tags={['CVE Detection', 'Risk Levels', 'Dependency Health']}
        />
        <FeatureCard
          side="left"
          image="/ui/features/3.png"
          title="GitHub Repository Security Scan"
          description="Connect your GitHub account to analyze source code dependencies and uncover vulnerabilities before deployment."
          tags={['GitHub OAuth', 'Source Code Scan', 'DevSecOps']}
        />
      </div>
    </div>
  );
}
