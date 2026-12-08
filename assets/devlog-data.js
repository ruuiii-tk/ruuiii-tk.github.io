// Devlog entries for rui. — Add new objects at the top of the array.
window.RUI_DEVLOG = [
  {
    id: 'sovr-dec-2026',
    date: '2026-12',
    tag: {
      es: 'SOVR · Releases & x86',
      en: 'SOVR · Releases & x86'
    },
    title: {
      es: 'A50 v4.3, S10 v3.3, rescate x86 de Tab 3 y primera ROM',
      en: 'A50 v4.3, S10 v3.3, Tab 3 x86 revival & first ROM'
    },
    summary: {
      es: 'Nuevas releases estables en A50 y S10, salto público del kernel Linux 3.4.113 para Galaxy Tab 3 10.1 y primeros experimentos con una ROM SOVR.',
      en: 'New stable releases on A50 and S10, public launch of the Linux 3.4.113 kernel for Galaxy Tab 3 10.1, and early experiments on a SOVR ROM.'
    },
    body: {
      es: [
        'Semana intensa en el laboratorio: cerré la v4.3 en Galaxy A50 (gobernador TEO, ZSTD 6.6, compactación proactiva y SW_TTBR0_PAN), publiqué finalmente el árbol y los ZIPs v3.3 para toda la serie Galaxy S10 y saqué en abierto el kernel v4.3 para la Galaxy Tab 3 10.1 Wi-Fi (santos10wifi).',
        'En la Tab 3 el salto ha sido enorme sobre silicio Intel Atom Z2560 x86: de 3.4.34 hasta Linux 3.4.113 con GCC 5.5.0, más de 40 CVEs cerrados, SELinux Enforcing v30 funcional en LineageOS 14.1, motor de audio Wolfson WM1811 y módulos KVM.',
        'Además ya he empezado a trastear con mi primera ROM SOVR precisamente sobre santos10wifi. De momento se queda en privado porque estoy probando muchas cosas antes de darle forma definitiva, así que he añadido toda la ficha de hardware y commits de la Tab 3 en la Wiki.'
      ],
      en: [
        'Busy week in the lab: wrapped up v4.3 on Galaxy A50 (TEO cpuidle, Linux 6.6 ZSTD, proactive compaction, and SW_TTBR0_PAN), officially pushed and released v3.3 for the Galaxy S10 series, and open-sourced v4.3 for the Galaxy Tab 3 10.1 Wi-Fi (santos10wifi).',
        'The Tab 3 took real low-level work on Intel Atom Z2560 x86: rebased from 3.4.34 to Linux 3.4.113 with GCC 5.5.0, 40+ closed CVEs, working SELinux Enforcing v30 on LineageOS 14.1, a custom Wolfson WM1811 sound engine, and KVM modules.',
        'I have also started building the first experimental SOVR ROM for santos10wifi. It stays private for now while I test ideas and figure out the exact direction, and the full hardware and commit breakdown for Tab 3 is now live in the Wiki.'
      ]
    }
  },
  {
    id: 'launch-site',
    date: '2026-11',
    tag: {
      es: 'Web · Estreno',
      en: 'Web · Launch'
    },
    title: {
      es: 'Estreno de mi web personal',
      en: 'Launching my personal website'
    },
    summary: {
      es: 'Nueva portada en modo claro y oscuro automático, bilingüe y con un espacio dedicado para documentar el avance de SOVR.',
      en: 'New personal space with automatic light/dark mode, bilingual support, and a dedicated section to track SOVR.'
    },
    body: {
      es: [
        'Por fin dejo atrás la página anterior y estreno un sitio hecho a mi medida: sobrio, monocromo, bilingüe según el navegador y con un apartado propio para SOVR.',
        'Iré utilizando este devlog para publicar notas breves sobre nuevas versiones de kernel, pruebas de hardware y cambios relevantes del proyecto.'
      ],
      en: [
        'Moving on from the previous page and launching a site built properly: clean, monochrome, bilingual based on browser preferences, and with a dedicated home for SOVR.',
        'I will use this devlog for concise updates on new kernel builds, hardware testing, and key project milestones.'
      ]
    }
  }
];
