// SHA-256 values identify the preserved original PNGs; src serves generated WebP derivatives.
/** Microsoft Fluent Emoji original 3D artwork. MIT license: /images/fluent/LICENSE. */
export const illustrationAssets = {
  cloud: {
    src: "/images/fluent/cloud.webp",
    name: "Cloud",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Cloud/3D/cloud_3d.png",
    sha256: "a4d4629711661a80f6b6b0081c0f84e65352518b2bf23f4c1bec55e297a9fafc",
  },
  desktop: {
    src: "/images/fluent/desktop.webp",
    name: "Desktop computer",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Desktop%20computer/3D/desktop_computer_3d.png",
    sha256: "f0ec12ccf1e9a2ff83f95cd8ba85e357e401d8dcdbc6bae596d23d77be7f74da",
  },
  laptop: {
    src: "/images/fluent/laptop.webp",
    name: "Laptop",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Laptop/3D/laptop_3d.png",
    sha256: "3b8a267f6c3d2721af925782bdbc11c4e1bc9ae806c5c875557b100393665aab",
  },
  briefcase: {
    src: "/images/fluent/briefcase.webp",
    name: "Briefcase",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Briefcase/3D/briefcase_3d.png",
    sha256: "b1cee11c4212de4d401109251f79ee875762b88d8b64d89a82847b8ebc0878e0",
  },
  books: {
    src: "/images/fluent/books.webp",
    name: "Books",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Books/3D/books_3d.png",
    sha256: "36f75eaa1e1a849fc950f43962b447c206d96244858468240a6a81beaa97f7be",
  },
  chart: {
    src: "/images/fluent/chart.webp",
    name: "Bar chart",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bar%20chart/3D/bar_chart_3d.png",
    sha256: "0d83833e992b128aa00b85220fc2f777516bbdeb92e9e1e019a7b715ecc6ef97",
  },
  brain: {
    src: "/images/fluent/brain.webp",
    name: "Brain",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Brain/3D/brain_3d.png",
    sha256: "37906c3f0b0495215df114d72565a389496dc4c5b2af02398abf9dc7dc5a2a43",
  },
  palette: {
    src: "/images/fluent/palette.webp",
    name: "Artist palette",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Artist%20palette/3D/artist_palette_3d.png",
    sha256: "147e62f6523e7e923add4ed5497bf90982d22e04eb2e65ab916b743de2dbe1d2",
  },
  camera: {
    src: "/images/fluent/camera.webp",
    name: "Movie camera",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Movie%20camera/3D/movie_camera_3d.png",
    sha256: "1a62dfdbca5a6a9e90aeacd9a0b3781ff588f4cb96025155fb55829f4020dd0c",
  },
  shield: {
    src: "/images/fluent/shield.webp",
    name: "Shield",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shield/3D/shield_3d.png",
    sha256: "3c1cc1b14f8dd43e8532f9fb751769cd68382a9f25c012b0549e352a8d953a94",
  },
  globe: {
    src: "/images/fluent/globe.webp",
    name: "Globe with meridians",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Globe%20with%20meridians/3D/globe_with_meridians_3d.png",
    sha256: "4a9f820aa69194995d91c6a23432814d67ea6740acc9939eadcc8d6ad1b90546",
  },
  phone: {
    src: "/images/fluent/phone.webp",
    name: "Telephone receiver",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Telephone%20receiver/3D/telephone_receiver_3d.png",
    sha256: "ee86ef399ada86680a826260e9855aec82c756345a02c93f5b036a41c076acb2",
  },
  plug: {
    src: "/images/fluent/plug.webp",
    name: "Electric plug",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Electric%20plug/3D/electric_plug_3d.png",
    sha256: "e0ba4840a13c08caea817f9fde77a63fdb8f18813984175466577e975a409788",
  },
  gear: {
    src: "/images/fluent/gear.webp",
    name: "Gear",
    source:
      "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Gear/3D/gear_3d.png",
    sha256: "415296d4fadabc2e0f6593143ea632948fef20a1cd73fbbc3dbda571f0421988",
  },
} as const;
export type IllustrationName = keyof typeof illustrationAssets;
