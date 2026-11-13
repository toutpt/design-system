export interface KnowledgeEntity {
  type: string;
  /** Import slug; empty string means the package root. */
  slug: string;
  /** Named import exposed at that slug. */
  name: string;
  description: string;
}

export interface KnowledgeManifest {
  $schema?: string;
  package: string;
  entities: KnowledgeEntity[];
}

export interface PackageKnowledge {
  packageName: string;
  packageDir: string;
  manifest: KnowledgeManifest;
}

export interface ResolvedEntity extends KnowledgeEntity {
  packageName: string;
  packageDir: string;
}
