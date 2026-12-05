export interface TechnologyBrand {
  label: string;
  src: string;
  source: string;
  assetUrl: string;
  note: string;
  sha256: string;
  bytes: number;
  archivePath?: string;
}
/** SHA-256 and bytes describe preserved original assets; PNG src paths use generated WebP derivatives.
 * Original vendor/project assets downloaded2026-11-25. See docs/TECHNOLOGY-ASSETS.md. */
export const technologyBranding: Record<string, TechnologyBrand> = {
  aws: {
    label: "AWS",
    src: "/images/technology/aws.webp",
    source: "https://aws.amazon.com/architecture/icons/",
    assetUrl:
      "https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_179x109.png",
    note: "AWS brand artwork; trademark rights remain with Amazon.",
    sha256: "94de254f3fadea01265e65c7430097f386db15d5d34372de344b2bd8670048b9",
    bytes: 3373,
  },
  gcp: {
    label: "Google Cloud",
    src: "/images/technology/gcp.webp",
    source: "https://cloud.google.com/icons",
    assetUrl: "https://www.gstatic.com/cgc/super_cloud_gradient.png",
    note: "Google Cloud brand artwork; Google brand and trademark guidelines apply.",
    sha256: "a332b54b620a2fa04413561c01c925cd40f936581c7bed52df424ecccc9c08b4",
    bytes: 9447,
  },
  azure: {
    label: "Microsoft Azure",
    src: "/images/technology/azure.svg",
    source: "https://learn.microsoft.com/en-us/azure/architecture/icons/",
    assetUrl: "https://learn.microsoft.com/en-us/media/logos/logo_azure.svg",
    note: "Microsoft product artwork; Microsoft trademark rights and use guidelines apply.",
    sha256: "d88389318a9eb53c19be90a0b91c51cbe16a7f4b8fa67530d82baba23ea04126",
    bytes: 2311,
  },
  python: {
    label: "Python",
    src: "/images/technology/python.svg",
    source: "https://www.python.org/community/logos/",
    assetUrl:
      "https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/files/python-logo-only.svg",
    note: "Python Software Foundation logo; Python logo and trademark usage policy applies.",
    sha256: "baec8662a1461c2cacc326b54d2727cb2f1ce07ba02d00f5b826d035104f649f",
    bytes: 9605,
  },
  terraform: {
    label: "Terraform",
    src: "/images/technology/terraform.svg",
    source: "https://github.com/hashicorp/design-system",
    assetUrl:
      "https://raw.githubusercontent.com/hashicorp/design-system/main/packages/flight-icons/svg/terraform-color-24.svg",
    note: "HashiCorp design-system artwork; repository licensing does not remove trademark rights.",
    sha256: "e2137e44c44942f52252a396cf42fcdd3fe1799fa65fb3ae8ccf73742a088dc5",
    bytes: 317,
  },
  docker: {
    label: "Docker",
    src: "/images/technology/docker.svg",
    source: "https://www.docker.com/company/newsroom/media-resources/",
    assetUrl:
      "https://www.docker.com/app/uploads/brand/logo/docker-mark-ether.svg",
    note: "Docker brand artwork; Docker trademark guidelines apply.",
    sha256: "1dc3f65bc4255375fc6c2c6fc7ab6159eb7083b372ff5925d63e0ce28676c7d5",
    bytes: 490,
  },
  postgresql: {
    label: "PostgreSQL",
    src: "/images/technology/postgresql.webp",
    source: "https://www.postgresql.org/about/press/",
    assetUrl: "https://www.postgresql.org/media/img/about/press/elephant.png",
    note: "PostgreSQL Slonik elephant supplied by the project press page; PostgreSQL trademark policy applies.",
    sha256: "ff92fb5d12a7fa6b23c2eb403d2edf4fbc58ced802021e1f02c3583cb70957be",
    bytes: 50279,
  },
  spark: {
    label: "Apache Spark",
    src: "/images/technology/spark.svg",
    source: "https://spark.apache.org/",
    assetUrl: "https://spark.apache.org/images/spark-logo-rev.svg",
    note: "Apache Spark project artwork; Apache trademark policy applies.",
    sha256: "19f38764a2d20e3cc24e7b57acf1fb16bc8a3711437232ab20f452d5bca7fdac",
    bytes: 5754,
  },
  react: {
    label: "React",
    src: "/images/technology/react.svg",
    source:
      "https://github.com/reactjs/react.dev/tree/main/public/images/brand",
    assetUrl:
      "https://raw.githubusercontent.com/reactjs/react.dev/main/public/images/brand/logo_light.svg",
    note: "React project brand artwork; project licensing and trademark rights apply.",
    sha256: "ebdfad4916a4c4b5ec0bdf80fe9c8476a7cb8b7e925e502f78260098cd65a543",
    bytes: 6644,
  },
  typescript: {
    label: "TypeScript",
    src: "/images/technology/typescript.svg",
    source: "https://www.typescriptlang.org/branding/",
    assetUrl:
      "https://raw.githubusercontent.com/microsoft/TypeScript-Website/v2/packages/typescriptlang-org/static/branding/ts-logo-128.svg",
    note: "TypeScript branding artwork; Microsoft trademark rights apply.",
    sha256: "25e995fa85ae9ff6b5749f4ffeb21b2fe71d74e9b8d8db8eac4b9732cd9ef287",
    bytes: 1747,
  },
  kubernetes: {
    label: "Kubernetes",
    src: "/images/technology/kubernetes.svg",
    source: "https://github.com/kubernetes/kubernetes/tree/master/logo",
    assetUrl:
      "https://raw.githubusercontent.com/kubernetes/kubernetes/master/logo/logo.svg",
    note: "Kubernetes project logo; Kubernetes/CNCF trademark rules apply.",
    sha256: "a8f6c3b81e588eb0eee4b5ae707ad11b16d0c5ce132719871e559eed0e61e6bf",
    bytes: 11626,
  },
  nodejs: {
    label: "Node.js",
    src: "/images/technology/nodejs.svg",
    source:
      "https://github.com/nodejs/nodejs.org/tree/main/apps/site/public/static/logos",
    assetUrl:
      "https://raw.githubusercontent.com/nodejs/nodejs.org/main/apps/site/public/static/logos/nodejsHex.svg",
    note: "Node.js project artwork; OpenJS Foundation trademark policy applies.",
    sha256: "e4c8de546b2462ad9497679c55609701144ffacd8e18ac17a7f7f7b795de9fe7",
    bytes: 2113,
  },
  airflow: {
    label: "Apache Airflow",
    src: "/images/technology/airflow.svg",
    source:
      "https://github.com/apache/airflow-site/tree/main/landing-pages/site/static/images",
    assetUrl:
      "https://raw.githubusercontent.com/apache/airflow-site/main/landing-pages/site/static/images/airflow-icon.svg",
    note: "Apache Airflow project artwork; Apache trademark policy applies.",
    sha256: "5ef09e84bc3ec931468369b388e9be65fd68fd93c09e53f73b15f295f67f60e3",
    bytes: 2566,
  },
  github: {
    label: "GitHub",
    src: "/images/technology/github.svg",
    source: "https://github.com/logos",
    assetUrl: "https://brand.github.com/GitHub_Logos.zip",
    archivePath: "GitHub Logos/SVG/GitHub_Invertocat_Black.svg",
    note: "Official GitHub downloadable brand kit. GitHub logo usage guidelines and trademark rights apply.",
    sha256: "693d7abe6f899646cc2e96856723b45e95f71885a54910b2749f6decdf7e1ee1",
    bytes: 1559,
  },
};
