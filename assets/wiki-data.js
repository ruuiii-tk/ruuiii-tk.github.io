// SOVR Wiki Data: Commit-by-commit kernel audit, audited hardware infobox & 360° gallery metadata
// Verified directly against git commit histories (SOVR-Kernel-A50, SOVR-Kernel-S10-Series, SOVR-Kernel-Tab-A8) and Samsung DTS/defconfigs.
window.SOVR_WIKI = [
  {
    id: 'a50',
    name: 'Samsung Galaxy A50',
    codename: 'a50',
    models: 'SM-A505F / FN / G / GN / N',
    statusType: 'stable',
    statusBadge: {
      es: 'v4.3 Estable',
      en: 'v4.3 Stable'
    },
    upstreamBase: {
      es: 'Mint Kernel (TenSeventy7) + OpenELA 4.14.357 (sync 4.19.325 ELTS)',
      en: 'Mint Kernel (TenSeventy7) + OpenELA 4.14.357 (sync 4.19.325 ELTS)'
    },
    toolchain: 'Clang 23.1.5 (LLVM 23) + LLD + ThinLTO',
    kernelBase: 'Linux 4.14.357-openela',
    repoUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-A50',
    releasesUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-A50/releases',
    summary: {
      es: 'Dispositivo principal de SOVR. Construido sobre Mint Kernel y rebasado hasta Linux 4.14.357-openela + ELTS (sync 4.19.325) con Clang 23.1.5 + ThinLTO, gobernador TEO, ZSTD 6.6, MGLRU + compactación proactiva, hardening v4.3 (SW_TTBR0_PAN, init_on_alloc, ZERO_CALL_USED_REGS) y SELinux Enforcing en los 8 builds.',
      en: 'SOVR flagship reference device. Built on Mint Kernel and rebased to Linux 4.14.357-openela + ELTS (sync 4.19.325) with Clang 23.1.5 + ThinLTO, TEO cpuidle, Linux 6.6 ZSTD, MGLRU + proactive compaction, v4.3 hardening (SW_TTBR0_PAN, init_on_alloc, ZERO_CALL_USED_REGS), and SELinux Enforcing across all 8 builds.'
    },
    gallery: {
      defaultModel: 'a50',
      models: [
        {
          key: 'a50',
          label: 'Galaxy A50',
          codename: 'a50',
          modelCode: 'SM-A505F / FN / G / GN / N',
          colors: [
            { id: 'black', name: 'Prism Black', hex: '#1c1e24' },
            { id: 'white', name: 'Prism White', hex: '#eff1f4' },
            { id: 'blue', name: 'Prism Blue', hex: '#2862ae' },
            { id: 'coral', name: 'Prism Coral', hex: '#eb685a' }
          ]
        }
      ]
    },
    kernelSections: [
      {
        id: 'base',
        num: '01',
        title: { es: 'Base Mint, Rebase LTS y Compilador', en: 'Mint Baseline, LTS Rebase & Compiler' },
        lead: {
          es: 'Evolución completa desde Mint Kernel hasta Linux 4.14.357-openela + ELTS y Clang 23.1.5.',
          en: 'Full progression from Mint Kernel up to Linux 4.14.357-openela + ELTS and Clang 23.1.5.'
        },
        items: [
          {
            label: { es: 'Rebase incremental LTS', en: 'Incremental LTS rebase' },
            text: {
              es: 'Sincronización progresiva 4.14.223 → 4.14.230 → 4.14.275 → 4.14.336 → 4.14.357-openela (sync 4.19.325 ELTS), rutinas ARM Optimized modernizadas con compatibilidad __iomem BSP y drivers Exynos 9610 intactos en i2c-s3c2410, dwc3/gadget, f_ncm, exynos-iommu, rt5665, futex, ext4 y f2fs.',
              en: 'Incremental sync 4.14.223 → 4.14.230 → 4.14.275 → 4.14.336 → 4.14.357-openela (sync 4.19.325 ELTS), modernized ARM Optimized Routines preserving 4.14 __iomem BSP compatibility, and Exynos 9610 drivers across i2c-s3c2410, dwc3/gadget, f_ncm, exynos-iommu, rt5665, futex, ext4, and f2fs.'
            }
          },
          {
            label: { es: 'Cadena de compilación', en: 'Compiler progression' },
            text: {
              es: 'Migración desde AOSP Clang 14.0.6 → 17.0.2 → LLVM 24 → ClangBuiltLinux Clang 23.1.5 + LLD 23.1.5 con ThinLTO, -O2 equilibrado, --icf=safe, prohibición de FP/NEON en codegen LTO y flags Cortex-A73 (-march=armv8-a+crypto+crc+sha2+aes).',
              en: 'Migrated from AOSP Clang 14.0.6 → 17.0.2 → LLVM 24 → ClangBuiltLinux Clang 23.1.5 + LLD 23.1.5 with ThinLTO, balanced -O2, --icf=safe, FP/NEON forbidden in LTO codegen, and Cortex-A73 flags (-march=armv8-a+crypto+crc+sha2+aes).'
            }
          }
        ]
      },
      {
        id: 'security',
        num: '02',
        title: { es: 'Seguridad, Hardening, SELinux y CVEs', en: 'Security, Hardening, SELinux & CVEs' },
        lead: {
          es: 'Endurecimiento profundo del kernel manteniendo compatibilidad completa con VINTF y Knox RKP.',
          en: 'Deep kernel-space hardening while keeping full VINTF and Knox RKP compatibility.'
        },
        items: [
          {
            label: { es: 'SELinux Enforcing', en: 'SELinux Enforcing' },
            text: {
              es: 'Separación estricta Enforcing/Permissive en v4.2 para que las 8 variantes (One UI y AOSP, con y sin KSU) arranquen en Enforcing sin errores de avc ni checkvintf; lectura no privilegiada permitida en nodos selinuxfs.',
              en: 'Strict Enforcing/Permissive separation in v4.2 so all 8 builds (One UI & AOSP, KSU & rootless) boot Enforcing with zero checkvintf errors; unprivileged read allowed on selinuxfs status nodes.'
            }
          },
          {
            label: { es: 'KernelSU-Next & SuSFS', en: 'KernelSU-Next & SuSFS' },
            text: {
              es: 'Evolución desde KernelSU v0.9.5 hasta KernelSU-Next v3.4.2 (UAPI v4/v5) con SuSFS v1.5.5 integrado en VFS: resolución del deadlock recursivo policy_rwlock en susfs_set_batch_sid, compatibilidad con punteros Knox RKP y exclusión de /vendor, /product y /system del umount.',
              en: 'Upgraded from KernelSU v0.9.5 to KernelSU-Next v3.4.2 (UAPI v4/v5) with in-kernel SuSFS v1.5.5: fixed policy_rwlock recursive deadlock in susfs_set_batch_sid, preserved Knox RKP pointers, and protected real /vendor, /product, /system partitions from umount.'
            }
          },
          {
            label: { es: 'Hardening v4.3 & CVEs', en: 'v4.3 Hardening & CVEs' },
            text: {
              es: 'SW_TTBR0_PAN, SLAB sin fusión + freelist randomization, init_on_alloc, ZERO_CALL_USED_REGS, aleatorización de stack por syscall, FORTIFY_SOURCE, REFCOUNT_FULL, Yama ptrace, BPF_JIT_HARDEN, BPF_UNPRIV_DEFAULT_OFF=y, ASLR 24 bits, DEBUG_LIST, spoofer /proc/cmdline y CVEs 2024-50302/53104/53197.',
              en: 'SW_TTBR0_PAN, unmerged SLAB + freelist randomization, init_on_alloc, ZERO_CALL_USED_REGS, per-syscall kstack randomization, FORTIFY_SOURCE, REFCOUNT_FULL, Yama ptrace, BPF_JIT_HARDEN, BPF_UNPRIV_DEFAULT_OFF=y, 24-bit ASLR, DEBUG_LIST, /proc/cmdline spoofer, and CVEs 2024-50302/53104/53197.'
            }
          }
        ]
      },
      {
        id: 'platform',
        num: '03',
        title: { es: 'TZDEV, VINTF y Estabilidad Exynos 9610', en: 'TZDEV, VINTF & Exynos 9610 Stability' },
        lead: {
          es: 'Correcciones críticas de arranque, TrustZone, USB ADB y controladores de potencia Exynos.',
          en: 'Critical boot, TrustZone, USB ADB, and Exynos power-driver fixes.'
        },
        items: [
          {
            label: { es: 'TZDEV & Variantes sin NFC', en: 'TZDEV & Non-NFC Variants' },
            text: {
              es: 'Contenedor startup.tzar actualizado desde Samsung U9, despliegue asíncrono para evitar deadlock SCSI RPMB, corrección de use-after-free, protección ante rechazo result=22 y fallback startup_old.tzar para SM-A505F sin NFC.',
              en: 'Updated startup.tzar from official Samsung U9, async deployment to eliminate SCSI RPMB deadlocks, use-after-free fix, rejection panic guard (result=22), and startup_old.tzar fallback for non-NFC SM-A505F.'
            }
          },
          {
            label: { es: 'VINTF & USB ADB', en: 'VINTF & USB ADB' },
            text: {
              es: 'Restauración de CONFIG_SCHED_DEBUG=y (+ helper __PS), CONFIG_AUDIT, CONFIG_USB_RTL8152 y /proc/config.gz (IKCONFIG) para cumplir Android 14 FCM sin popups internos; desactivación de CONFIG_USB_USBNET para recuperar el modo gadget USB/ADB.',
              en: 'Restored CONFIG_SCHED_DEBUG=y (+ __PS helper), CONFIG_AUDIT, CONFIG_USB_RTL8152, and /proc/config.gz (IKCONFIG) for 0-error Android 14 FCM; disabled CONFIG_USB_USBNET to restore reliable USB ADB gadget mode.'
            }
          },
          {
            label: { es: 'Fixes Exynos & SHRP', en: 'Exynos & SHRP fixes' },
            text: {
              es: 'Eliminación de bucle en suspend en exynos-acme, fix QoS en exynos-ufc, truncamiento en exynos64 cpuidle, accesos __iomem (memcpy_toio/memset_io) en SRAM ACPM y CHUB/nanohub, PM_DEBUG, defconfigs sincronizados y lookup DTB en SHRP (a505*).',
              en: 'Killed suspend loop in exynos-acme, fixed exynos-ufc QoS leak, resolved exynos64 cpuidle truncation, added __iomem SRAM helpers on Exynos ACPM and CHUB/nanohub, enabled PM_DEBUG, synced defconfigs, and fixed SHRP DTB lookup (a505*).'
            }
          }
        ]
      },
      {
        id: 'scheduler',
        num: '04',
        title: { es: 'Planificador EAS/EMS, GPU y Respuesta Táctil', en: 'EAS/EMS Scheduler, GPU & Touch' },
        lead: {
          es: 'Equilibrio entre eficiencia energética en reposo y respuesta inmediata alineada a OPPs reales.',
          en: 'Balancing deep idle efficiency against instant OPP-aligned responsiveness.'
        },
        items: [
          {
            label: { es: 'EMS, Cgroups & UCLAMP', en: 'EMS, Cgroups & UCLAMP' },
            text: {
              es: 'Desactivación de CONFIG_UCLAMP_ASSIST (corrupción slab en cpuset), bounds hardening en EMS, CONFIG_SCHED_AUTOGROUP, CGROUP_TOPAPP mapeado a SCHED_POLICY_PERF, fondo en SCHED_POLICY_EFF, aigo (+31.25% headroom + iowait_boost + migration_cost=500 µs) y tasas energy_adaptive (100/250 µs subida, 2000 µs bajada).',
              en: 'Disabled CONFIG_UCLAMP_ASSIST (cpuset slab corruption), EMS CPU bounds hardening, CONFIG_SCHED_AUTOGROUP, CGROUP_TOPAPP mapped to SCHED_POLICY_PERF, background to SCHED_POLICY_EFF, aigo (+31.25% headroom + iowait_boost + 500 µs migration cost), and energy_adaptive rates (100/250 µs up, 2000 µs down).'
            }
          },
          {
            label: { es: 'Input & Boot Booster', en: 'Input & Boot Booster' },
            text: {
              es: 'Pisos táctiles alineados a OPPs (1.664 GHz A73 / 1.222 GHz A53 / 1.014 GHz MIF / 533 MHz INT) y sovr_boot_booster temporal (50s KSU / 30s Non-KSU EROFS), estabilizando el reposo en 702 MHz LITTLE / 1040 MHz BIG.',
              en: 'OPP-aligned touch floors (1.664 GHz A73 / 1.222 GHz A53 / 1.014 GHz MIF / 533 MHz INT) and timed sovr_boot_booster (50s KSU / 30s Non-KSU EROFS), settling cleanly to 702 MHz LITTLE / 1040 MHz BIG idle.'
            }
          },
          {
            label: { es: 'TEO CPUIdle & GPU Mali', en: 'TEO CPUIdle & Mali GPU' },
            text: {
              es: 'Backport del gobernador CPUIdle TEO como predeterminado en exynos_idle3, +5 °C de margen térmico en DTS, devfreq simpleinteractive desanclado de CPU0 y Mali-G72 DVFS hasta 845 MHz con coarse_demand.',
              en: 'Backported TEO CPUIdle governor set as default on exynos_idle3, +5 °C DTS thermal headroom, devfreq simpleinteractive unbound from CPU0, and Mali-G72 DVFS up to 845 MHz with coarse_demand.'
            }
          }
        ]
      },
      {
        id: 'memory',
        num: '05',
        title: { es: 'Memoria, EROFS, Almacenamiento, Red y Audio', en: 'Memory, EROFS, Storage, Net & Audio' },
        lead: {
          es: 'Reclamación de memoria moderna, sistema de archivos EROFS acelerado y red sin bufferbloat.',
          en: 'Modern page reclaim, accelerated EROFS root support, and low-latency networking.'
        },
        items: [
          {
            label: { es: 'MGLRU, ZSTD 6.6 & Compaction', en: 'MGLRU, ZSTD 6.6 & Compaction' },
            text: {
              es: 'MGLRU con fixes upstream per-zone/zsmalloc, ZSTD actualizado a Linux 6.6 (v1.5.2+ con fix ZSTD_FALLTHROUGH para Mali r38p1) + ZRAM Writeback, compactación proactiva, watermark_boost y MADV_COLD/MADV_PAGEOUT/process_madvise().',
              en: 'MGLRU with upstream per-zone/zsmalloc fixes, Linux 6.6 ZSTD (v1.5.2+ with Mali r38p1 ZSTD_FALLTHROUGH fix) + ZRAM Writeback, proactive compaction, watermark_boost, and MADV_COLD/MADV_PAGEOUT/process_madvise().'
            }
          },
          {
            label: { es: 'EROFS, F2FS & E/S', en: 'EROFS, F2FS & I/O' },
            text: {
              es: 'EROFS nativo con big-pcluster, PCPU_KTHREAD_HIPRI y LZ4 NEON; fixes en DTBs Android 14 (eliminación de nodo product conflictivo y fallback EINVAL/EUCLEAN); planificador Anxiety por defecto (+ CFQ, FIOPS, SIO, ZEN, Deadline, NOOP, MQ-Deadline, Kyber), Dynamic Fsync 2.0, OverlayFS y MTP 512 KB.',
              en: 'Native EROFS with big-pcluster, PCPU_KTHREAD_HIPRI & NEON LZ4; Android 14 DTB fixes (removed conflicting product node & EINVAL/EUCLEAN mount guards); Anxiety default I/O (+ CFQ, FIOPS, SIO, ZEN, Deadline, NOOP, MQ-Deadline, Kyber), Dynamic Fsync 2.0, OverlayFS & 512 KB MTP.'
            }
          },
          {
            label: { es: 'Red & Audio', en: 'Network & Audio' },
            text: {
              es: 'fq_codel por defecto (+ CAKE) + Google BBR + TCP SYN cookies y RFC1337 activos por defecto (mayor margen auto-tuning TCP) + WireGuard v1.0.0; Boeffla Sound Control / Flar2.',
              en: 'Default fq_codel (+ CAKE) + Google BBR + TCP SYN cookies & RFC1337 enabled by default (higher TCP auto-tuning share) + WireGuard v1.0.0; Boeffla Sound Control / Flar2.'
            }
          }
        ]
      },
      {
        id: 'variants',
        num: '06',
        title: { es: 'Matriz de ROMs y Aislamiento Mali DDK', en: 'ROM Matrix & Mali DDK Isolation' },
        lead: {
          es: 'Cada ZIP AnyKernel3 aísla sus scripts init, DTBs y la versión exacta del driver Mali Bifrost.',
          en: 'Each AnyKernel3 ZIP isolates its own init scripts, DTBs, and exact Mali Bifrost driver version.'
        },
        items: [
          {
            label: { es: 'One UI 6.x (A14)', en: 'One UI 6.x (A14)' },
            text: {
              es: 'Validado físicamente (Mali R38P1): instalación EROFS pura sin copias heredadas sobre /system.',
              en: 'Hardware-validated (Mali R38P1): pure EROFS kernel-only install with zero legacy /system writes.'
            }
          },
          {
            label: { es: 'One UI 4 (A12) & AOSP', en: 'One UI 4 (A12) & AOSP' },
            text: {
              es: 'Community Beta con Mali R32P1 restaurado, init.sovr.rc, init.zram.rc, fallback Wi-Fi MAC EFS y soporte de Android 12 hasta Android 16 GSIs (sdk_ver=36).',
              en: 'Community Beta with Mali R32P1 restored, init.sovr.rc, init.zram.rc, Wi-Fi MAC EFS fallback, and Android 12–16 GSI support (sdk_ver=36).'
            }
          },
          {
            label: { es: 'One UI 3.1 (A11)', en: 'One UI 3.1 (A11)' },
            text: {
              es: 'Community Beta con Mali R26P0 y scripts aislados init.ramplus.rc / init.pageboost.rc.',
              en: 'Community Beta with Mali R26P0 and isolated init.ramplus.rc / init.pageboost.rc scripts.'
            }
          }
        ]
      }
    ],
    commitTimeline: [
      { sha: '103558f', date: '2026-12-02', tag: 'ak3', text: { es: 'Fix de búsqueda de partición DTB en SHRP y soporte de nombres a505* en AnyKernel3.', en: 'Fixed SHRP DTB partition lookup and added a505* device names in AnyKernel3.' } },
      { sha: 'daaffe1', date: '2026-11-29', tag: 'v4.3', text: { es: 'TEO cpuidle, ZSTD 6.6, MGLRU + compactación proactiva + process_madvise, SW_TTBR0_PAN/init_on_alloc/ZERO_CALL_USED_REGS, SYN cookies y fixes __iomem ACPM/CHUB.', en: 'TEO cpuidle, Linux 6.6 ZSTD, MGLRU + proactive compaction + process_madvise, SW_TTBR0_PAN/init_on_alloc/ZERO_CALL_USED_REGS, SYN cookies & __iomem ACPM/CHUB fixes.' } },
      { sha: 'e87fe99', date: '2026-11-15', tag: 'v4.2', text: { es: 'All-Enforcing, Clang 23.1.5 + ThinLTO, CVE-2024-50302/53104/53197, fq_codel y aislamiento Mali R26P0/R32P1/R38P1.', en: 'All-Enforcing, Clang 23.1.5 + ThinLTO, CVE-2024-50302/53104/53197, fq_codel & Mali R26P0/R32P1/R38P1 isolation.' } },
      { sha: 'fc42e5b', date: '2026-11-07', tag: 'fix', text: { es: 'Fallback startup_old.tzar en TZDEV para variantes SM-A505F sin NFC y silenciamiento de probe F2FS.', en: 'Added TZDEV startup_old.tzar fallback for non-NFC SM-A505F variants and silenced F2FS probe noise.' } },
      { sha: '1c14a47', date: '2026-11-03', tag: 'v4.1-final', text: { es: 'Fixes DTB EROFS para One UI 6 (eliminación de nodo product conflictivo), TZDEV asíncrono y VINTF FCM.', en: 'One UI 6 EROFS DTB fixes (conflicting product node removal), async TZDEV deploy & VINTF FCM compliance.' } },
      { sha: '98c776a', date: '2026-10-15', tag: 'v4.0', text: { es: 'Silicon Unlock: EROFS nativo, KernelSU-Next v3.4.2, ThinLTO, MGLRU, sovr_boot_booster y latencia táctil.', en: 'Silicon Unlock: native EROFS, KernelSU-Next v3.4.2, ThinLTO, MGLRU, sovr_boot_booster & touch latency overhaul.' } },
      { sha: '01c9e1f', date: '2026-10-10', tag: 'v3.13', text: { es: 'SuSFS v1.5.5 integrado con Knox RKP, fix de deadlock policy_rwlock y AOSP Clang 17.0.2.', en: 'SuSFS v1.5.5 integration with Knox RKP, policy_rwlock deadlock fix & AOSP Clang 17.0.2.' } },
      { sha: '6d142d5', date: '2026-10-08', tag: 'v3.6', text: { es: 'Backport de CAKE network scheduler, ZRAM Writeback, SLAB freelist randomization y GPU 845 MHz.', en: 'CAKE network scheduler backport, ZRAM Writeback, SLAB freelist randomization & 845 MHz GPU.' } },
      { sha: 'c15fad3', date: '2026-09-26', tag: 'v1.0–v3.0', text: { es: 'Rebase de Linux 4.14.223 a 4.14.336 sobre Mint Kernel, TCP BBR, ZRAM ZSTD, Anxiety y WireGuard.', en: 'Rebased from Linux 4.14.223 to 4.14.336 on Mint Kernel, TCP BBR, ZSTD ZRAM, Anxiety & WireGuard.' } }
    ],
    hardwareGroups: [
      {
        category: 'soc',
        title: { es: 'SoC & Memoria', en: 'SoC & Memory' },
        rows: [
          {
            label: { es: 'SoC / CPU', en: 'SoC / CPU' },
            part: 'Samsung Exynos 9610 (10 nm)',
            note: { es: '4× A73 @ 2.31 GHz + 4× A53 @ 1.74 GHz', en: '4× A73 @ 2.31 GHz + 4× A53 @ 1.74 GHz' }
          },
          {
            label: { es: 'GPU', en: 'GPU' },
            part: 'ARM Mali-G72 MP3',
            note: { es: 'Bifrost (DDK R26P0 / R32P1 / R38P1)', en: 'Bifrost (DDK R26P0 / R32P1 / R38P1)' }
          },
          {
            label: { es: 'RAM & Flash', en: 'RAM & Flash' },
            part: '4 / 6 GB LPDDR4X · 64 / 128 GB UFS 2.1',
            note: { es: 'Ranura microSDXC dedicada', en: 'Dedicated microSDXC slot' }
          }
        ]
      },
      {
        category: 'display',
        title: { es: 'Pantalla & Táctil', en: 'Display & Touch' },
        rows: [
          {
            label: { es: 'Panel & DDIC', en: 'Panel & DDIC' },
            part: '6.4" Super AMOLED · DDIC EA8076',
            note: { es: '1080×2340 FHD+ · DPU 2.0 + mDNIe', en: '1080×2340 FHD+ · DPU 2.0 + mDNIe' }
          },
          {
            label: { es: 'Touch IC', en: 'Touch IC' },
            part: 'Melfas MSS100 / Imagis IST40xx',
            note: { es: 'melfas,mms_ts / imagis,ist40xx-ts según lote', en: 'melfas,mms_ts / imagis,ist40xx-ts by batch' }
          }
        ]
      },
      {
        category: 'power',
        title: { es: 'Energía & Carga', en: 'Power & Charging' },
        rows: [
          {
            label: { es: 'PMIC Principal', en: 'Main PMIC' },
            part: 'Samsung S2MPU09',
            note: { es: 'samsung,s2mpu09mfd · Reguladores y RTC', en: 'samsung,s2mpu09mfd · Core rails & RTC' }
          },
          {
            label: { es: 'IF-PMIC / Carga', en: 'IF-PMIC / Charger' },
            part: 'Silicon Mitus SM5713',
            note: { es: 'Carga rápida AFC 15 W, Fuel Gauge, MUIC y CCIC USB-C', en: '15 W AFC fast charging, Fuel Gauge, MUIC & USB-C CCIC' }
          },
          {
            label: { es: 'PMIC Cámara', en: 'Camera PMIC' },
            part: 'Samsung S2MPB03',
            note: { es: 'samsung,s2mpb03pmic · Alimentación sensores', en: 'samsung,s2mpb03pmic · Sensor power rails' }
          },
          {
            label: { es: 'Batería & USB', en: 'Battery & USB' },
            part: '4000 mAh Li-Ion · USB-C 2.0',
            note: { es: '3900 mAh nominal · Carga rápida AFC 15 W', en: '3900 mAh rated · 15 W AFC fast charging' }
          }
        ]
      },
      {
        category: 'audio',
        title: { es: 'Audio & Háptica', en: 'Audio & Haptics' },
        rows: [
          {
            label: { es: 'Códec Audio', en: 'Audio Codec' },
            part: 'Realtek ALC5665 (RT5665)',
            note: { es: 'Samsung ABOX DSP · Salida Jack 3.5 mm', en: 'Samsung ABOX DSP · 3.5 mm headphone jack' }
          },
          {
            label: { es: 'Amplificador', en: 'Amplifier' },
            part: 'NXP TFA9872 (Smart PA)',
            note: { es: 'Altavoz inferior mono', en: 'Bottom mono speaker' }
          },
          {
            label: { es: 'Vibrador', en: 'Vibrator' },
            part: 'SEC Vibrator (ERM)',
            note: { es: 'CONFIG_SEC_VIB', en: 'CONFIG_SEC_VIB' }
          }
        ]
      },
      {
        category: 'sensors',
        title: { es: 'Sensores & Biometría', en: 'Sensors & Biometrics' },
        rows: [
          {
            label: { es: 'Huella óptica', en: 'Fingerprint' },
            part: 'Egis Technology ET7xx',
            note: { es: 'etspi,et7xx (SPI) bajo pantalla AMOLED', en: 'etspi,et7xx (SPI) under AMOLED panel' }
          },
          {
            label: { es: 'IMU (6 ejes)', en: 'IMU (6-axis)' },
            part: 'TDK InvenSense ICM-42605M',
            note: { es: 'Acelerómetro + giroscopio vía SSP', en: 'Accelerometer + gyroscope via SSP' }
          },
          {
            label: { es: 'Magnetómetro', en: 'Magnetometer' },
            part: 'AKM AK09918C',
            note: { es: 'Brújula 3 ejes vía SSP', en: '3-axis compass via SSP' }
          },
          {
            label: { es: 'Luz & Prox.', en: 'Light & Prox.' },
            part: 'ams TCS3701 + Sensortek STK3x3x',
            note: { es: 'Luz ambiental y proximidad vía SSP', en: 'ALS + proximity via SSP' }
          },
          {
            label: { es: 'SAR & Hall', en: 'SAR & Hall' },
            part: 'Coreriver TC3xxK + Hall / Certify Hall',
            note: { es: 'Detección de agarre y funda magnética', en: 'Grip SAR & magnetic cover detection' }
          }
        ]
      },
      {
        category: 'camera',
        title: { es: 'Cámaras & Flash', en: 'Cameras & Flash' },
        rows: [
          {
            label: { es: 'Principal (25 MP)', en: 'Main (25 MP)' },
            part: 'Sony IMX576 + AF Dongwoon DW9808',
            note: { es: 'f/1.7, PDAF, actuador VCM dw9808', en: 'f/1.7, PDAF, dw9808 VCM actuator' }
          },
          {
            label: { es: 'Ultra Wide & Depth', en: 'Ultra Wide & Depth' },
            part: 'Samsung S5K4HA (8 MP) + GalaxyCore GC5035 (5 MP)',
            note: { es: 'f/2.2 123° + profundidad · ISP FIMC-IS v6.10', en: 'f/2.2 123° + depth · FIMC-IS v6.10 ISP' }
          },
          {
            label: { es: 'Frontal (25 MP)', en: 'Front (25 MP)' },
            part: 'Samsung ISOCELL S5K2X5',
            note: { es: 'f/2.0 foco fijo (Quad-Bayer)', en: 'f/2.0 fixed focus (Quad-Bayer)' }
          },
          {
            label: { es: 'Flash LED', en: 'LED Flash' },
            part: 'Controlado por SM5713-FLED',
            note: { es: 'Canal boost LED integrado en el chip SM5713', en: 'Boost flash LED channel inside SM5713' }
          }
        ]
      },
      {
        category: 'connectivity',
        title: { es: 'Conectividad', en: 'Connectivity' },
        rows: [
          {
            label: { es: 'Wi-Fi / BT / GNSS', en: 'Wi-Fi / BT / GNSS' },
            part: 'Samsung S.LSI Maxwell · LTE Cat.6',
            note: { es: 'Wi-Fi 5 ac dual-band, BT 5.0, GNSS shdmem', en: 'Dual-band Wi-Fi 5 ac, BT 5.0, shdmem GNSS' }
          },
          {
            label: { es: 'NFC & MST', en: 'NFC & MST' },
            part: 'NXP PN547 / SEC-NFC + MST TEEGRIS',
            note: { es: 'Solo en variantes regionales como SM-A505FN', en: 'Regional variants only (e.g. SM-A505FN)' }
          }
        ]
      }
    ]
  },

  {
    id: 's10',
    name: 'Samsung Galaxy S10 Series',
    codename: 'beyondxlte',
    headerCodename: 'beyond0/1/2lte',
    models: 'SM-G970F / SM-G973F / SM-G975F',
    statusType: 'stable',
    statusBadge: {
      es: 'v3.3 Estable',
      en: 'v3.3 Stable'
    },
    upstreamBase: {
      es: 'Samsung OSRC (4.14.113) → OpenELA 4.14.357 + ELTS',
      en: 'Samsung OSRC (4.14.113) → OpenELA 4.14.357 + ELTS'
    },
    toolchain: 'Clang 23.1.5 (LLVM 23) + LLD + ThinLTO',
    kernelBase: 'Linux 4.14.357-openela',
    repoUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-S10-Series',
    releasesUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-S10-Series/releases',
    excludedNote: {
      es: 'Nota: Galaxy S10 5G (beyondx / SM-G977B) queda excluido de este árbol al usar módem externo Exynos 5100, carga 25 W USB-PD PPS, pantalla 6.7" y sensores 3D ToF que requieren un kernel separado.',
      en: 'Note: Galaxy S10 5G (beyondx / SM-G977B) is excluded from this tree as its external Exynos 5100 modem, 25 W USB-PD PPS charging, 6.7" panel, and 3D ToF sensors require a separate kernel.'
    },
    summary: {
      es: 'Construido desde cero sobre las fuentes oficiales de Samsung OSRC (Android 12 / 4.14.113), rebasado hasta OpenELA 4.14.357 con 214 parches ELTS y Clang 23.1.5 + ThinLTO, incorporando parches CVE hasta 2025, gobernador TEO, audio Madera sin clipping y el motor LED RGB sobre el sensor MAX86915.',
      en: 'Built from scratch on official Samsung OSRC drops (Android 12 / 4.14.113), rebased to OpenELA 4.14.357 with 214 ELTS fixes and Clang 23.1.5 + ThinLTO, adding CVE backports through 2025, TEO cpuidle, unclipped Madera Hi-Fi audio, and the MAX86915 RGB LED engine.'
    },
    gallery: {
      defaultModel: 's10plus',
      models: [
        {
          key: 's10e',
          label: 'S10e',
          codename: 'beyond0lte',
          modelCode: 'SM-G970F',
          colors: [
            { id: 'black', name: 'Prism Black', hex: '#1c1e24' },
            { id: 'white', name: 'Prism White', hex: '#eef2f5' },
            { id: 'green', name: 'Prism Green', hex: '#1f6c71' },
            { id: 'blue', name: 'Prism Blue', hex: '#2e74c0' },
            { id: 'yellow', name: 'Canary Yellow', hex: '#f4d43b' }
          ]
        },
        {
          key: 's10',
          label: 'S10',
          codename: 'beyond1lte',
          modelCode: 'SM-G973F',
          colors: [
            { id: 'black', name: 'Prism Black', hex: '#1c1e24' },
            { id: 'white', name: 'Prism White', hex: '#eef2f5' },
            { id: 'green', name: 'Prism Green', hex: '#1f6c71' },
            { id: 'blue', name: 'Prism Blue', hex: '#2e74c0' },
            { id: 'pink', name: 'Flamingo Pink', hex: '#f29386' }
          ]
        },
        {
          key: 's10plus',
          label: 'S10+',
          codename: 'beyond2lte',
          modelCode: 'SM-G975F',
          colors: [
            { id: 'black', name: 'Prism Black', hex: '#1c1e24' },
            { id: 'white', name: 'Prism White', hex: '#eef2f5' },
            { id: 'green', name: 'Prism Green', hex: '#1f6c71' },
            { id: 'blue', name: 'Prism Blue', hex: '#2e74c0' },
            { id: 'pink', name: 'Flamingo Pink', hex: '#f29386' },
            { id: 'ceramic-black', name: 'Ceramic Black', hex: '#232325' },
            { id: 'ceramic-white', name: 'Ceramic White', hex: '#e9e7e2' }
          ]
        }
      ]
    },
    kernelSections: [
      {
        id: 'base',
        num: '01',
        title: { es: 'Base Samsung OSRC, Rebase LTS y Compilador', en: 'Samsung OSRC Base, LTS Rebase & Compiler' },
        lead: {
          es: 'Salto completo desde la base oficial de Samsung 4.14.113 hasta 4.14.357-OpenELA + ELTS con ThinLTO.',
          en: 'Full rebase from stock Samsung 4.14.113 up to 4.14.357-OpenELA + ELTS with ThinLTO.'
        },
        items: [
          {
            label: { es: 'Rebase OSRC → 4.14.357', en: 'OSRC → 4.14.357 Rebase' },
            text: {
              es: 'Partiendo de SM-G975F EUR 12 (4.14.113), rebasado paso a paso (4.14.240 → 4.14.284 → 4.14.357 + 214 fixes ELTS 4.19.324-325), manteniendo struct cred RKP/KDP, FIPS GCM (exynos-diskcipher), alineación MMIO en fvmap_init, guardas NULL en wacom y exynos_adc sin regresiones.',
              en: 'Started from SM-G975F EUR 12 (4.14.113), incrementally rebased (4.14.240 → 4.14.284 → 4.14.357 + 214 ELTS 4.19.324-325 fixes), preserving RKP/KDP struct cred, FIPS GCM (exynos-diskcipher), fvmap_init MMIO alignment, wacom NULL guards, and exynos_adc stability.'
            }
          },
          {
            label: { es: 'Clang 23.1.5 + ThinLTO', en: 'Clang 23.1.5 + ThinLTO' },
            text: {
              es: 'ThinLTO + ld.lld con guardas de secciones FIPS y -mgeneral-regs-only (prohibiendo emisión SIMD/NEON en helpers LTO), indexación ELF por nombre para fmp, tuning Exynos M4 / ARMv8.2-A, cripto hardware ARM64, HW_AFDBM, CRC32/CRC32C, copy_page optimizado, purga de erratas obsoletas y desactivación de AUDITSYSCALL (manteniendo CONFIG_AUDIT).',
              en: 'ThinLTO + ld.lld with FIPS section/GC guards and -mgeneral-regs-only (forbidding SIMD in outlined LTO helpers), symbol-name FIPS indexing, Exynos M4 / ARMv8.2-A tuning, ARM64 hardware crypto, HW_AFDBM, ARMv8 CRC32/CRC32C, optimized copy_page, obsolete errata purge & AUDITSYSCALL disabled (retaining CONFIG_AUDIT).'
            }
          }
        ]
      },
      {
        id: 'security',
        num: '02',
        title: { es: 'Seguridad, Hardening y Parches CVE (2022–2025)', en: 'Security, Hardening & CVEs (2022–2025)' },
        lead: {
          es: 'Backports recientes de Mali y red combinados con mitigaciones de memoria de kernels modernos.',
          en: 'Recent Mali and networking CVEs paired with modern kernel memory hardening.'
        },
        items: [
          {
            label: { es: 'Parches CVE', en: 'CVE Backports' },
            text: {
              es: 'GPU Mali (CVE-2022-36449, CVE-2022-38181 UAF, CVE-2023-26083, CVE-2023-4211, CVE-2023-6241), posix-cpu-timers (CVE-2025-38352), af_packet (CVE-2025-38617) y validación de límites PFN dma_buf en tzdev (kcalloc).',
              en: 'Mali GPU (CVE-2022-36449, CVE-2022-38181 UAF, CVE-2023-26083, CVE-2023-4211, CVE-2023-6241), posix-cpu-timers (CVE-2025-38352), af_packet (CVE-2025-38617), and tzdev dma_buf PFN bounds validation.'
            }
          },
          {
            label: { es: 'Hardening v3.3', en: 'v3.3 Hardening' },
            text: {
              es: 'SHUFFLE_PAGE_ALLOCATOR (aleatorización de páginas), init_on_alloc, aleatorización de stack por syscall, SLUB sin fusión, Yama, DEBUG_WX, STRICT_DEVMEM, SYN_COOKIES, RFC1337, bpf_jit_harden=2, TRIM_UNUSED_KSYMS, purga de MAGIC_SYSRQ/UPROBES y spoofer /proc/cmdline.',
              en: 'SHUFFLE_PAGE_ALLOCATOR, init_on_alloc, per-syscall kernel stack offset randomization, unmerged SLUB, Yama, DEBUG_WX, STRICT_DEVMEM, SYN_COOKIES, RFC1337, bpf_jit_harden=2, TRIM_UNUSED_KSYMS, MAGIC_SYSRQ/UPROBES purged & /proc/cmdline spoofer.'
            }
          }
        ]
      },
      {
        id: 'sleep',
        num: '03',
        title: { es: 'Energía, Deep Sleep y Estabilidad Exynos 9820', en: 'Power, Deep Sleep & Exynos 9820 Fixes' },
        lead: {
          es: 'Resolución sistemática de bloqueos en reposo profundo, freezer y relojes del Exynos 9820.',
          en: 'Systematic fixes for deep sleep freezes, watchdogs, and Exynos 9820 clock domains.'
        },
        items: [
          {
            label: { es: 'TEO & PSI', en: 'TEO & PSI' },
            text: {
              es: 'Backport del gobernador CPUIdle TEO (Timer Events Oriented) como predeterminado para Exynos 9820, junto a Pressure Stall Information (PSI) con soporte cgroup/kernfs .poll y HZ_300.',
              en: 'Backported TEO (Timer Events Oriented) CPUIdle governor as default for Exynos 9820, plus Pressure Stall Information (PSI) with cgroup/kernfs .poll and HZ_300.'
            }
          },
          {
            label: { es: 'Fixes de Deep Sleep', en: 'Deep Sleep Fixes' },
            text: {
              es: 'Resuelto reset del watchdog del clúster Little en suspensión, deadlock en dwc3 USB durante suspend, guardas pd-fsys0a en exynos-pm y exynos-usbdrd, hang del freezer (PF_NOFREEZE), bucle en exynos-hiu, resincronización exynos-acme sin BUG_ON, fuga binder free_async_space y loop 100% de fs-writeback.',
              en: 'Fixed Little Cluster hardware watchdog reset in deep sleep, dwc3 suspend deadlock, pd-fsys0a power guards in exynos-pm/exynos-usbdrd, freezer hang (PF_NOFREEZE), exynos-hiu polling bounds, exynos-acme BUG_ON removal, binder free_async_space leak & fs-writeback 100% CPU loop.'
            }
          },
          {
            label: { es: 'Schedutil tri-clúster', en: 'Tri-Cluster Schedutil' },
            text: {
              es: 'Tasas unificadas v3.3 entre los 3 clústeres (A55 / A75 / M4), Tri-Cluster Boot Booster, undervolt hardware, latencia táctil de 500 µs, simpleinteractive desanclado de CPU0, limpieza SSP (SSP_DBG=0 + fix IIO del Sensor HAL) y fixes One UI 6.1.1 (bpfloader/BPF_JIT, caché SELinux AVC, háptica CS40L2X y cámara BSS_V02).',
              en: 'Unified v3.3 schedutil ramp rates across all 3 clusters (A55 / A75 / M4), Tri-Cluster Boot Booster, hardware undervolt, 500 µs touch latency, simpleinteractive unbound from CPU0, SSP debloat (SSP_DBG=0 + Samsung Sensor HAL IIO fix) & One UI 6.1.1 fixes (bpfloader/BPF_JIT, SELinux AVC cache, CS40L2X haptics & BSS_V02 camera).'
            }
          }
        ]
      },
      {
        id: 'memory',
        num: '04',
        title: { es: 'Memoria, GPU Mali-G76, EROFS y UFS', en: 'Memory, Mali-G76 GPU, EROFS & UFS' },
        lead: {
          es: 'ZSTD moderno de Linux 6.6, prefiltro de entropía Shannon y estabilidad de texturas Mali.',
          en: 'Linux 6.6 ZSTD, Shannon entropy pre-filtering, and Mali texture pool stability.'
        },
        items: [
          {
            label: { es: 'ZSTD 6.6 & Entropía', en: 'ZSTD 6.6 & Entropy' },
            text: {
              es: 'ZSTD actualizado a Linux 6.6 (v1.5.2), prefiltro Shannon CONFIG_ZRAM_ENTROPY, MGLRU per-zone, THP madvise, watermark_boost y SWP_SYNCHRONOUS_IO.',
              en: 'Upgraded ZSTD to Linux 6.6 (v1.5.2), Shannon entropy pre-filter (CONFIG_ZRAM_ENTROPY), per-zone MGLRU, THP madvise, watermark_boost & SWP_SYNCHRONOUS_IO.'
            }
          },
          {
            label: { es: 'EROFS, UFS & Mali', en: 'EROFS, UFS & Mali' },
            text: {
              es: 'EROFS (LineageOS 23.2 + pcpu + LZ4 NEON), cargador ramdisk SAR para LineageOS/AOSP, OverlayFS compatible con Knox RKP, blk-mq UFS con mq-deadline default (y fix RQF_PREEMPT en SDEV_QUIESCE), discard F2FS ajustado para UFS y Mali-G76 con pool de texturas de 128 MB (sin MALI_2MB_ALLOC inestable).',
              en: 'EROFS (LineageOS 23.2 + pcpu + NEON LZ4), Android SAR ramdisk loader for LineageOS/AOSP, Knox RKP-compatible OverlayFS, UFS blk-mq defaulting to mq-deadline (with RQF_PREEMPT SDEV_QUIESCE fix), UFS F2FS discard tuning, and Mali-G76 128 MB texture pool (unstable MALI_2MB_ALLOC disabled).'
            }
          }
        ]
      },
      {
        id: 'audio-net',
        num: '05',
        title: { es: 'Audio Hi-Fi Madera, USB-C DSD y Wi-Fi 6', en: 'Madera Hi-Fi Audio, USB-C DSD & Wi-Fi 6' },
        lead: {
          es: 'Limpieza de distorsión en el DAC Cirrus Logic, soporte DSD nativo por USB-C y mejoras en Wi-Fi 6.',
          en: 'Eliminating Cirrus Logic DAC clipping, native USB-C DSD audio, and Wi-Fi 6 tuning.'
        },
        items: [
          {
            label: { es: 'Cirrus Logic Madera', en: 'Cirrus Logic Madera' },
            text: {
              es: 'Desbloqueo del DAC Hi-Fi CS47L93 imponiendo techo digital estricto a 0 dBFS (128) para eliminar clipping al máximo volumen, más reset delay upstream (2–3 ms) con reintentos en mfd/madera.',
              en: 'Unlocked CS47L93 Hi-Fi DAC with strict 0 dBFS (128) digital ceiling to stop max-volume clipping, plus upstream 2–3 ms reset delay & retry in mfd/madera.'
            }
          },
          {
            label: { es: 'USB-C DAC & Wi-Fi 6', en: 'USB-C DAC & Wi-Fi 6' },
            text: {
              es: 'Backport UAC2 dsd_raw y quirks para DACs USB-C modernos; Wi-Fi 6 TWT & HE Hotspot (BCM4375), BBR con pacing fq, TCP Wi-Fi 6 ajustado y WireGuard nativo.',
              en: 'Backported UAC2 dsd_raw and modern USB-C DAC quirks; Wi-Fi 6 TWT & HE Hotspot (BCM4375), BBR fq pacing, tuned Wi-Fi 6 TCP & native WireGuard.'
            }
          }
        ]
      },
      {
        id: 'sovr-control',
        num: '06',
        title: { es: 'LED MAX86915 y SOVR Control WebUI', en: 'MAX86915 LED & SOVR Control WebUI' },
        lead: {
          es: 'Control hardware exclusivo sobre el sensor trasero y ajustes al vuelo mediante módulo KernelSU.',
          en: 'Custom hardware control over the rear RGB LEDs and live tuning via KernelSU module.'
        },
        items: [
          {
            label: { es: 'SOVR LED (MAX86915)', en: 'SOVR LED (MAX86915)' },
            text: {
              es: 'Firma POST RGB en el arranque y motor de notificaciones sobre los LEDs Rojo/Verde/Azul del sensor MAX86915 (MODE_SVC, tope seguro al 75% / 20 mA, mezcla multicolor y aviso tic-tic al voltear el teléfono).',
              en: 'Boot POST RGB signature and notification engine driving Red/Green/Blue LEDs on MAX86915 (MODE_SVC, 75% / 20 mA safety cap, multi-color mixing & flip tic-tic alerts).'
            }
          },
          {
            label: { es: 'SOVR Control & Wakelocks', en: 'SOVR Control & Wakelocks' },
            text: {
              es: 'WebUI integrada con hooks manuales de KernelSU-Next y mosaicos Quick Settings para cambiar al vuelo entre Rendimiento, Equilibrado y Eficiencia (CPU 3 clústeres + Mali + E/S + VM) y gestionar blocked_wakelocks.',
              en: 'Bundled WebUI with manual KernelSU-Next hooks and Quick Settings tiles to switch live between Performance, Balanced, and Efficiency profiles (tri-cluster + Mali + I/O + VM) and control blocked_wakelocks.'
            }
          }
        ]
      }
    ],
    commitTimeline: [
      { sha: '53655c6', date: '2026-11-29', tag: 'v3.3', text: { es: 'Publicación oficial de SOVR Kernel v3.3 en GitHub (fusión de sovr-oneui6 en main y releases ZIP).', en: 'Official public GitHub launch of SOVR Kernel v3.3 (merged sovr-oneui6 into main with ZIP releases).' } },
      { sha: '1c4e606', date: '2026-11-20', tag: 'v3.3-rc', text: { es: 'Banner e instalador v3.3, CVEs 2022–2025, Madera 2-3ms, UAC2 DSD, TEO default, copy_page y TRIM_UNUSED_KSYMS.', en: 'v3.3 installer & banner, 2022–2025 CVEs, Madera 2-3ms, UAC2 DSD, default TEO, copy_page & TRIM_UNUSED_KSYMS.' } },
      { sha: '32f5d7f', date: '2026-11-15', tag: 'hardening', text: { es: 'ThinLTO + ld.lld, ZSTD 6.6, ZRAM_ENTROPY, PSI, SHUFFLE_PAGE_ALLOCATOR, init_on_alloc y kstack randomization.', en: 'ThinLTO + ld.lld, Linux 6.6 ZSTD, ZRAM_ENTROPY, PSI, SHUFFLE_PAGE_ALLOCATOR, init_on_alloc & kstack randomization.' } },
      { sha: '6865423', date: '2026-11-10', tag: 'sleep', text: { es: 'Resueltos resets de watchdog Little Cluster, deadlock dwc3 USB, guardas pd-fsys0a y resync exynos-acme.', en: 'Fixed Little Cluster watchdog resets, dwc3 suspend deadlock, pd-fsys0a guards & exynos-acme resume.' } },
      { sha: 'a00fff2', date: '2026-11-07', tag: 'v3.2', text: { es: 'WebUI SOVR Control en KernelSU, pool Mali 128 MB (sin MALI_2MB_ALLOC) y fix freezer PF_NOFREEZE.', en: 'KernelSU SOVR Control WebUI, 128 MB Mali texture pool (no MALI_2MB_ALLOC) & PF_NOFREEZE freezer fix.' } },
      { sha: '7a44f86', date: '2026-10-31', tag: 'v3.0', text: { es: 'Rebase One UI 6.1.1 (214 CVEs ELTS), Wi-Fi 6 TWT/HE Hotspot, HW AFDBM y fix bpfloader/CS40L2X.', en: 'One UI 6.1.1 rebase (214 ELTS CVEs), Wi-Fi 6 TWT/HE Hotspot, HW AFDBM & bpfloader/CS40L2X fixes.' } },
      { sha: 'c8ff672', date: '2026-10-16', tag: 'v2.0–v2.2', text: { es: 'DAC Madera techo 0 dBFS, backport EROFS LineageOS 23.2, ZSTD ZRAM y fix binder free_async_space.', en: 'Madera DAC 0 dBFS ceiling, LineageOS 23.2 EROFS backport, ZSTD ZRAM & binder free_async_space fix.' } },
      { sha: '43d3d40', date: '2026-10-01', tag: 'v1.0–v1.3', text: { es: 'Origen Samsung OSRC 4.14.113, KernelSU-Next, undervolt, WireGuard, BBR y LED RGB MAX86915.', en: 'Samsung OSRC 4.14.113 base, KernelSU-Next, undervolt, WireGuard, BBR & MAX86915 RGB LED engine.' } }
    ],
    hardwareGroups: [
      {
        category: 'soc',
        title: { es: 'SoC & Memoria', en: 'SoC & Memory' },
        rows: [
          {
            label: { es: 'SoC / CPU', en: 'SoC / CPU' },
            part: 'Samsung Exynos 9820 (8 nm LPP)',
            note: { es: '2× Mongoose M4 @ 2.73 GHz + 2× A75 @ 2.31 GHz + 4× A55 @ 1.95 GHz + NPU', en: '2× Mongoose M4 @ 2.73 GHz + 2× A75 @ 2.31 GHz + 4× A55 @ 1.95 GHz + NPU' }
          },
          {
            label: { es: 'GPU', en: 'GPU' },
            part: 'ARM Mali-G76 MP12',
            note: { es: '12 núcleos · Pool texturas 128 MB en SOVR', en: '12 cores · 128 MB texture pool in SOVR' }
          },
          {
            label: { es: 'RAM & Flash', en: 'RAM & Flash' },
            models: ['s10e'],
            part: '6 / 8 GB LPDDR4X · 128 / 256 GB UFS 2.1',
            note: { es: 'Bandeja híbrida microSDXC', en: 'Hybrid microSDXC slot' }
          },
          {
            label: { es: 'RAM & Flash', en: 'RAM & Flash' },
            models: ['s10'],
            part: '8 GB LPDDR4X · 128 / 512 GB UFS 2.1',
            note: { es: 'Bandeja híbrida microSDXC', en: 'Hybrid microSDXC slot' }
          },
          {
            label: { es: 'RAM & Flash', en: 'RAM & Flash' },
            models: ['s10plus'],
            part: '8 / 12 GB LPDDR4X · 128 / 512 GB / 1 TB UFS 2.1',
            note: { es: 'Bandeja híbrida microSDXC', en: 'Hybrid microSDXC slot' }
          }
        ]
      },
      {
        category: 'display',
        title: { es: 'Pantalla & Táctil', en: 'Display & Touch' },
        rows: [
          {
            label: { es: 'Panel & DDIC', en: 'Panel & DDIC' },
            models: ['s10e'],
            part: '5.8" Dynamic AMOLED plano · DDIC S6E3FA7',
            note: { es: '1080×2280 FHD+ · HDR10+', en: '1080×2280 FHD+ · HDR10+' }
          },
          {
            label: { es: 'Panel & DDIC', en: 'Panel & DDIC' },
            models: ['s10'],
            part: '6.1" Dynamic AMOLED curvo · DDIC S6E3HA9',
            note: { es: '1440×3040 QHD+ · HDR10+', en: '1440×3040 QHD+ · HDR10+' }
          },
          {
            label: { es: 'Panel & DDIC', en: 'Panel & DDIC' },
            models: ['s10plus'],
            part: '6.4" Dynamic AMOLED curvo · DDIC S6E3HA9',
            note: { es: '1440×3040 QHD+ · HDR10+', en: '1440×3040 QHD+ · HDR10+' }
          },
          {
            label: { es: 'PMIC & Táctil', en: 'PMIC & Touch' },
            part: 'Samsung S2DOS05 + SEC_TS (TCLMV2)',
            note: { es: 'samsung,s2dos05pmic y sec,sec_ts', en: 'samsung,s2dos05pmic & sec,sec_ts' }
          }
        ]
      },
      {
        category: 'power',
        title: { es: 'Energía & Carga', en: 'Power & Charging' },
        rows: [
          {
            label: { es: 'PMICs Duales', en: 'Dual PMICs' },
            part: 'Samsung S2MPS19 + S2MPS20',
            note: { es: 'Master (+ RTC) + Slave para rails del Exynos 9820', en: 'Master (+ RTC) + Slave for Exynos 9820 rails' }
          },
          {
            label: { es: 'IF-PMIC / Carga', en: 'IF-PMIC / Charger' },
            part: 'Maxim Integrated MAX77705',
            note: { es: 'Carga rápida AFC 15 W, Fuel Gauge, MUIC y CCIC USB-C', en: '15 W AFC fast charging, Fuel Gauge, MUIC & USB-C CCIC' }
          },
          {
            label: { es: 'PMICs Cámara', en: 'Camera PMICs' },
            part: 'Samsung S2MPB02 + S2MPB03',
            note: { es: 'Reguladores LDO dedicados a módulos ópticos', en: 'Dedicated LDO regulators for camera modules' }
          },
          {
            label: { es: 'Carga Inalámbrica', en: 'Wireless Charging' },
            part: 'IDT / Renesas P9320S',
            note: { es: 'idt,mfc-charger · Qi/PMA 15 W + Wireless PowerShare', en: 'idt,mfc-charger · 15 W Qi/PMA + Wireless PowerShare' }
          },
          {
            label: { es: 'Batería & USB', en: 'Battery & USB' },
            models: ['s10e'],
            part: '3100 mAh Li-Ion · USB-C 3.1 Gen 1',
            note: { es: 'DisplayPort Alt Mode (DeX) · Carga AFC 15 W', en: 'DisplayPort Alt Mode (DeX) · 15 W AFC charging' }
          },
          {
            label: { es: 'Batería & USB', en: 'Battery & USB' },
            models: ['s10'],
            part: '3400 mAh Li-Ion · USB-C 3.1 Gen 1',
            note: { es: 'DisplayPort Alt Mode (DeX) · Carga AFC 15 W', en: 'DisplayPort Alt Mode (DeX) · 15 W AFC charging' }
          },
          {
            label: { es: 'Batería & USB', en: 'Battery & USB' },
            models: ['s10plus'],
            part: '4100 mAh Li-Ion · USB-C 3.1 Gen 1',
            note: { es: 'DisplayPort Alt Mode (DeX) · Carga AFC 15 W', en: 'DisplayPort Alt Mode (DeX) · 15 W AFC charging' }
          }
        ]
      },
      {
        category: 'audio',
        title: { es: 'Audio & Háptica', en: 'Audio & Haptics' },
        rows: [
          {
            label: { es: 'Códec Audio Hi-Fi', en: 'Hi-Fi Audio Codec' },
            part: 'Cirrus Logic CS47L93 (Madera)',
            note: { es: 'DAC Jack 3.5 mm con techo digital 0 dBFS en SOVR', en: '3.5 mm jack DAC with 0 dBFS digital ceiling in SOVR' }
          },
          {
            label: { es: 'Amplificadores', en: 'Amplifiers' },
            part: 'Cirrus Logic CS35L40 / CS35L41',
            note: { es: 'Doble Smart PA estéreo Dolby Atmos', en: 'Dual Smart PAs for Dolby Atmos stereo' }
          },
          {
            label: { es: 'Motor Háptico', en: 'Haptic Motor' },
            part: 'Cirrus Logic CS40L2x + MAX77705',
            note: { es: 'Actuador lineal LRA de alta precisión', en: 'Precision LRA linear haptic actuator' }
          }
        ]
      },
      {
        category: 'sensors',
        title: { es: 'Sensores & Biometría', en: 'Sensors & Biometrics' },
        rows: [
          {
            label: { es: 'Huella', en: 'Fingerprint' },
            models: ['s10e'],
            part: 'Egis Technology ET5xx (lateral)',
            note: { es: 'Sensor capacitivo SPI integrado en el botón de encendido', en: 'Side capacitive SPI sensor integrated in the power button' }
          },
          {
            label: { es: 'Huella', en: 'Fingerprint' },
            models: ['s10', 's10plus'],
            part: 'Qualcomm QBT2000 / QFS2530',
            note: { es: 'Lector ultrasónico 3D bajo pantalla', en: '3D ultrasonic under-display fingerprint sensor' }
          },
          {
            label: { es: 'Biometría HRM/SpO₂', en: 'HRM / SpO₂ Sensor' },
            models: ['s10', 's10plus'],
            part: 'Maxim Integrated MAX86915',
            note: { es: 'Pulso, SpO₂ y control LED RGB directo en SOVR', en: 'Heart rate, SpO₂ & direct RGB LED control in SOVR' }
          },
          {
            label: { es: 'Sensor Hub & GNSS', en: 'Sensor Hub & GNSS' },
            part: 'Broadcom BCM4773 / BCM47752',
            note: { es: 'Sensor Hub SPI dedicado y GNSS multi-constelación', en: 'Dedicated SPI Sensor Hub & multi-constellation GNSS' }
          },
          {
            label: { es: 'IMU / Brújula / Baro', en: 'IMU / Compass / Baro' },
            part: 'STM LSM6DSO + AKM AK09918C + STM LPS22H',
            note: { es: '6 ejes, magnetómetro 3 ejes y barómetro', en: '6-axis IMU, 3-axis compass & barometer' }
          },
          {
            label: { es: 'Luz, SAR & Hall', en: 'ALS, SAR & Hall' },
            part: 'ams TCS3407 + Semtech SX9330 + Hall',
            note: { es: 'Luz RGB bajo pantalla, agarre SAR y funda', en: 'Under-display RGB ALS, SAR grip & cover' }
          }
        ]
      },
      {
        category: 'camera',
        title: { es: 'Cámaras & Flash', en: 'Cameras & Flash' },
        rows: [
          {
            label: { es: 'Principal (12 MP)', en: 'Main (12 MP)' },
            models: ['s10e'],
            part: 'Samsung S5K2L4 (12 MP)',
            note: { es: 'f/1.5–f/2.4, OIS, Dual Pixel AF · Sin teleobjetivo', en: 'f/1.5–f/2.4, OIS, Dual Pixel AF · No telephoto lens' }
          },
          {
            label: { es: 'Principal & Tele', en: 'Main & Telephoto' },
            models: ['s10', 's10plus'],
            part: 'Samsung S5K2L4 (12 MP) + S5K3M3 (12 MP)',
            note: { es: 'f/1.5–f/2.4 + Tele 2×, doble OIS y AF AK737x/ZC569', en: 'f/1.5–f/2.4 + 2× Tele, dual OIS & AK737x/ZC569 AF' }
          },
          {
            label: { es: 'Ultra Gran Angular', en: 'Ultra-Wide' },
            part: 'Samsung S5K3P9 (16 MP)',
            note: { es: 'f/2.2, 123° · ISP FIMC-IS v7.0', en: 'f/2.2, 123° · FIMC-IS v7.0 ISP' }
          },
          {
            label: { es: 'Frontal (10 MP)', en: 'Front (10 MP)' },
            models: ['s10e', 's10'],
            part: 'Samsung S5K3J1 (10 MP)',
            note: { es: 'f/1.9, Dual Pixel AF', en: 'f/1.9, Dual Pixel AF' }
          },
          {
            label: { es: 'Frontales (10 + 8 MP)', en: 'Front Cameras (10 + 8 MP)' },
            models: ['s10plus'],
            part: 'Samsung S5K3J1 (10 MP) + S5K4HA (8 MP)',
            note: { es: 'Dual Pixel AF + sensor RGB de profundidad secundario', en: 'Dual Pixel AF + secondary RGB depth sensor' }
          },
          {
            label: { es: 'Flash LED', en: 'LED Flash' },
            part: 'Controlado por S2MPB02-FLED',
            note: { es: 'Driver LED integrado en el PMIC auxiliar S2MPB02', en: 'LED flash driver integrated on S2MPB02' }
          }
        ]
      },
      {
        category: 'connectivity',
        title: { es: 'Conectividad', en: 'Connectivity' },
        rows: [
          {
            label: { es: 'Wi-Fi 6 & BT 5.0', en: 'Wi-Fi 6 & BT 5.0' },
            part: 'Broadcom BCM4375 (PCIe)',
            note: { es: 'Primer móvil comercial con 802.11ax (Wi-Fi 6) + TWT/HE', en: 'First commercial smartphone with 802.11ax (Wi-Fi 6) + TWT/HE' }
          },
          {
            label: { es: 'Módem Celular', en: 'Cellular Modem' },
            part: 'Samsung Shannon 5000',
            note: { es: 'LTE-Advanced Pro Cat.20 (hasta 2 Gbps)', en: 'LTE-Advanced Pro Cat.20 (up to 2 Gbps)' }
          },
          {
            label: { es: 'NFC, eSE & MST', en: 'NFC, eSE & MST' },
            part: 'SEC-NFC + eSE P3 LSI + MST TEEGRIS',
            note: { es: 'Pagos sin contacto y elemento seguro hardware', en: 'Contactless payments & hardware secure element' }
          }
        ]
      }
    ]
  },

  {
    id: 'tab3',
    name: 'Samsung Galaxy Tab 3 10.1',
    codename: 'santos10wifi',
    models: 'GT-P5210 (Wi-Fi)',
    statusType: 'stable',
    statusBadge: {
      es: 'v4.3 Estable',
      en: 'v4.3 Stable'
    },
    upstreamBase: {
      es: 'Samsung OSRC 3.4.34 → Linux 3.4.113 + 40+ backports CVE',
      en: 'Samsung OSRC 3.4.34 → Linux 3.4.113 + 40+ CVE backports'
    },
    toolchain: 'GCC 5.5.0 (-march=atom -mtune=atom -fstack-protector-strong)',
    kernelBase: 'Linux 3.4.113-sovr',
    repoUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-santos10wifi',
    releasesUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-santos10wifi/releases',
    excludedNote: {
      es: 'ROM SOVR: En paralelo al kernel público v4.3, la primera ROM SOVR para santos10wifi se encuentra en desarrollo privado en fase experimental.',
      en: 'SOVR ROM: Alongside the public v4.3 kernel, the first SOVR ROM for santos10wifi is in private experimental development.'
    },
    summary: {
      es: 'Rescate integral sobre silicio Intel Atom Z2560 (Clover Trail+ x86). Rebasado de Linux 3.4.34 hasta 3.4.113 con GCC 5.5.0, más de 40 CVEs cerrados, SELinux Enforcing v30 nativo en TouchWiz 4.4.2, CM11 y LineageOS 14.1, motor de audio Wolfson WM1811 y módulos KVM.',
      en: 'Full low-level revival on Intel Atom Z2560 (Clover Trail+ x86) silicon. Rebased from Linux 3.4.34 up to 3.4.113 with GCC 5.5.0, 40+ closed CVEs, strict SELinux Enforcing v30 across TouchWiz 4.4.2, CM11, and LineageOS 14.1, custom Wolfson WM1811 sound engine, and KVM modules.'
    },
    gallery: {
      defaultModel: 'tab3',
      models: [
        {
          key: 'tab3',
          label: 'Galaxy Tab 3 10.1',
          codename: 'santos10wifi',
          modelCode: 'GT-P5210',
          angles: 3,
          landscape: true,
          colors: [
            { id: 'white', name: 'White', hex: '#f2f3f5' }
          ]
        }
      ]
    },
    kernelSections: [
      {
        id: 'base',
        num: '01',
        title: { es: 'Rebase Linux 3.4.34 → 3.4.113 y GCC 5.5.0', en: 'Linux 3.4.34 → 3.4.113 Rebase & GCC 5.5.0' },
        lead: {
          es: 'Salto completo al último mantenimiento de la rama 3.4 con compilación optimizada para Atom Saltwell.',
          en: 'Full rebase to the end of the 3.4 branch with Atom Saltwell compiler tuning.'
        },
        items: [
          {
            label: { es: 'Rebase OSRC → 3.4.113', en: 'OSRC → 3.4.113 Rebase' },
            text: {
              es: 'Fusión completa desde Samsung 3.4.34 hasta Linux 3.4.113 (55cfcd5), manteniendo drivers Clover Trail+ (sec_getlog/board-santos10-i2c con KALLSYMS_ALL, intel_soc_pmu con FRAME_POINTER y drop de T_FINISHED BUG_ON en jbd2 para ext4 Samsung).',
              en: 'Full upstream merge from Samsung 3.4.34 to Linux 3.4.113 (55cfcd5), keeping Clover Trail+ drivers intact (sec_getlog/board-santos10-i2c with KALLSYMS_ALL, intel_soc_pmu with FRAME_POINTER, and Samsung ext4 jbd2 T_FINISHED fix).'
            }
          },
          {
            label: { es: 'GCC 5.5.0 Saltwell & Debloat', en: 'GCC 5.5.0 Saltwell & Debloat' },
            text: {
              es: 'Compilación con GCC 5.5.0 (-m32 -march=atom -mtune=atom -O2 -fomit-frame-pointer -std=gnu89, -mfpmath=387 -mno-sse en boot), /proc/config.gz (IKCONFIG_PROC) activo y purga de SEC_DEBUG, ISDN, TIMER_STATS y SYSCTL_SYSCALL.',
              en: 'Built with GCC 5.5.0 (-m32 -march=atom -mtune=atom -O2 -fomit-frame-pointer -std=gnu89, -mfpmath=387 -mno-sse boot flags), active /proc/config.gz (IKCONFIG_PROC), and purged SEC_DEBUG, ISDN, TIMER_STATS, and SYSCTL_SYSCALL bloat.'
            }
          }
        ]
      },
      {
        id: 'security',
        num: '02',
        title: { es: 'Seguridad, Hardening y 40+ Parches CVE', en: 'Security, Hardening & 40+ CVEs' },
        lead: {
          es: 'Mitigaciones modernas y cierre masivo de vulnerabilidades portadas a Linux 3.4 x86.',
          en: 'Modern mitigations and broad vulnerability backports to Linux 3.4 x86.'
        },
        items: [
          {
            label: { es: 'Hardening Kernel', en: 'Kernel Hardening' },
            text: {
              es: '-fstack-protector-strong, NX hardware PAE (HIGHMEM64G + X86_PAE), DEBUG_RODATA / DEBUG_SET_MODULE_RONX, DEBUG_STRICT_USER_COPY_CHECKS, ASLR mmap de 16 bits, Stack Clash guard, SECCOMP_FILTER + TSYNC, getrandom(2) (syscall #355), kptr_restrict=2, dmesg_restrict=1 y perf_event_paranoid=3.',
              en: '-fstack-protector-strong, hardware PAE NX (HIGHMEM64G + X86_PAE), DEBUG_RODATA / DEBUG_SET_MODULE_RONX, DEBUG_STRICT_USER_COPY_CHECKS, 16-bit mmap ASLR, Stack Clash guard, SECCOMP_FILTER + TSYNC, getrandom(2) (#355), kptr_restrict=2, dmesg_restrict=1 & perf_event_paranoid=3.'
            }
          },
          {
            label: { es: 'CVEs Android & Privilegios', en: 'Privilege & Android CVEs' },
            text: {
              es: 'Bad Binder (CVE-2019-2215), Dirty COW (CVE-2016-5195), WrongZone (CVE-2018-9568), mremap TLB race (CVE-2018-18281), mq_notify UAF (CVE-2017-11176), timerfd (CVE-2017-10661), futex_requeue (CVE-2018-6927), add_key/reqkey (CVE-2017-7472/17807), crypto/hmac, x_tables, fsnotify, ashmem_mutex, fork->exe_file y oom_score_adj 0400.',
              en: 'Bad Binder (CVE-2019-2215), Dirty COW (CVE-2016-5195), WrongZone (CVE-2018-9568), mremap TLB race (CVE-2018-18281), mq_notify UAF (CVE-2017-11176), timerfd (CVE-2017-10661), futex_requeue (CVE-2018-6927), add_key/reqkey (CVE-2017-7472/17807), crypto/hmac, x_tables, fsnotify, ashmem_mutex, fork->exe_file & 0400 oom_score_adj.'
            }
          },
          {
            label: { es: 'CVEs Red & Bluetooth', en: 'Network & BT CVEs' },
            text: {
              es: 'BlueBorne (CVE-2017-1000251) + L2CAP/BNEP/RFCOMM, TCP SACK Panic/Slowness/MSS (CVE-2019-11477/78/79), SegmentSmack/FragmentSmack (CVE-2018-5390/91), Challenge ACK (CVE-2016-5696), AF_PACKET (CVE-2017-7308/15649/1000111 y CVE-2020-14386), xfrm_user (CVE-2017-7184/16939), UDP UFO y leak de framebuffer (CVE-2016-8405).',
              en: 'BlueBorne (CVE-2017-1000251) + L2CAP/BNEP/RFCOMM, TCP SACK Panic/Slowness/MSS (CVE-2019-11477/78/79), SegmentSmack/FragmentSmack (CVE-2018-5390/91), Challenge ACK (CVE-2016-5696), AF_PACKET (CVE-2017-7308/15649/1000111 & CVE-2020-14386), xfrm_user (CVE-2017-7184/16939), UDP UFO & framebuffer info leak (CVE-2016-8405).'
            }
          }
        ]
      },
      {
        id: 'nougat',
        num: '03',
        title: { es: 'Stack Android 7.1.2 Nougat y SELinux Enforcing', en: 'Android 7.1.2 Nougat Stack & SELinux' },
        lead: {
          es: 'Soporte completo en rama sovr-3.4-n para arrancar Android 7.1.2 en Enforcing estricto.',
          en: 'Full sovr-3.4-n subsystem stack to boot Android 7.1.2 in strict SELinux Enforcing.'
        },
        items: [
          {
            label: { es: 'SELinux v30 & Netd', en: 'SELinux v30 & Netd' },
            text: {
              es: 'Política SELinux v30 (AVTAB_XPERMS + hooks Binder), enrutado UID (FRA_UID_START/END), fwmark_reflect, tcp_fwmark_accept, SOCK_DESTROY, IPv4/v6 rpfilter, NFLOG/NFQUEUE/TPROXY, túneles IPv6 IPsec, xt_IDLETIMER, dummy0 y setns() de namespaces mount.',
              en: 'SELinux Policy v30 (AVTAB_XPERMS + Binder hooks), UID routing (FRA_UID_START/END), fwmark_reflect, tcp_fwmark_accept, SOCK_DESTROY, IPv4/v6 rpfilter, NFLOG/NFQUEUE/TPROXY, IPv6 IPsec, xt_IDLETIMER, dummy0, and mount-namespace setns() backport.'
            }
          },
          {
            label: { es: 'Runtime Nougat x86', en: 'Nougat x86 Runtime' },
            text: {
              es: 'sdcardfs + configfs de Nougat, UID_CPUTIME, LMK rbtree, PM_AUTOSLEEP, emulación de opcodes SSSE3/SSE4.1, fixes sync.c y DRM TTM HIGHMEM, controladores compilados monolíticamente (# CONFIG_MODULES is not set) y fade PWM cuadrático 200 Hz en LEDs táctiles.',
              en: 'Nougat sdcardfs + configfs, UID_CPUTIME, LMK rbtree, PM_AUTOSLEEP, SSSE3/SSE4.1 opcode emulation, sync.c & DRM TTM HIGHMEM fixes, monolithic built-in drivers (# CONFIG_MODULES is not set), and 200 Hz quadratic-gamma touchkey LED PWM fade.'
            }
          }
        ]
      },
      {
        id: 'perf',
        num: '04',
        title: { es: 'Atom Z2560, GPU SGX544MP2, Memoria y E/S', en: 'Atom Z2560, SGX544MP2 GPU, Memory & I/O' },
        lead: {
          es: 'Exprimir 1 GB de RAM con LZ4 ZRAM, KSM con timers diferidos y GPU PowerVR con burst.',
          en: 'Stretching 1 GB RAM with LZ4 ZRAM, deferrable KSM, and PowerVR burst clocks.'
        },
        items: [
          {
            label: { es: 'CPU, GPU & Carga USB', en: 'CPU, GPU & USB Charge' },
            text: {
              es: 'Gobernador interactive con touchboost a 1.33 GHz (800–1600 MHz), PowerVR SGX544MP2 GPU_BURST (400/533 MHz), RCU_FAST_NO_HZ, workqueues energéticas, carga rápida USB y soporte CDP en MAX77693 y ajuste wakelock RX en bcmdhd.',
              en: 'Interactive governor with 1.33 GHz touchboost (800–1600 MHz), PowerVR SGX544MP2 GPU_BURST (400/533 MHz), RCU_FAST_NO_HZ, power-efficient workqueues, MAX77693 USB fast-charge + CDP, and bcmdhd RX wakelock tuning.'
            }
          },
          {
            label: { es: 'LZ4 ZRAM, KSM & FS', en: 'LZ4 ZRAM, KSM & FS' },
            text: {
              es: 'LZ4 ZRAM mainline (Linux 3.11) multi-stream, KSM con deferred_timer=1 (256 pág / 250 ms sin despertar CPUs en C6/S0i3), planificador ROW por defecto (MMC_CLKGATE), backport F2FS (+ fixes NULL tree/fiemap), NTFS R/W, CIFS y DriveDroid CD-ROM.',
              en: 'Mainline LZ4 ZRAM (Linux 3.11) multi-stream, KSM with backported deferred_timer=1 (256 pages / 250 ms without waking C6/S0i3 idle), default ROW I/O (MMC_CLKGATE), F2FS backport (+ NULL tree/fiemap fixes), RW NTFS, CIFS & DriveDroid CD-ROM.'
            }
          }
        ]
      },
      {
        id: 'audio-net',
        num: '05',
        title: { es: 'Motor Wolfson WM1811, Red fq_codel y KVM', en: 'Wolfson WM1811 Audio, fq_codel & KVM' },
        lead: {
          es: 'Control analógico/digital directo sobre el DAC Wolfson, red sin bufferbloat y módulos KVM x86.',
          en: 'Direct analog/digital control over the Wolfson DAC, low-latency net, and x86 KVM modules.'
        },
        items: [
          {
            label: { es: 'SOVR Sound (WM1811)', en: 'SOVR Sound (WM1811)' },
            text: {
              es: '15+ controles en /sys/kernel/sovr_sound/: dac_osr128/adc_osr128, dac_direct, fll_tuning, dac_drc_disable, noise_gate_disable, headphone_gain_db (0–6 dB), ecualizador HW de 5 bandas, stereo_3d, speaker_boost, mono_downmix, adc_hpf_enable, drc_mode y hp_balance.',
              en: '15+ sysfs controls in /sys/kernel/sovr_sound/: dac_osr128/adc_osr128, dac_direct, fll_tuning, dac_drc_disable, noise_gate_disable, headphone_gain_db (0–6 dB), 5-band HW EQ, stereo_3d, speaker_boost, mono_downmix, adc_hpf_enable, drc_mode & hp_balance.'
            }
          },
          {
            label: { es: 'Red & Módulos KVM', en: 'Network & KVM Modules' },
            text: {
              es: 'Backport de sch_fq_codel (predeterminado) + TCP Westwood + defaults endurecidos (rp_filter=1, syncookies, rfc1337), cripto x86 acelerada (AES_586, SHA256, SERPENT_SSE2, TWOFISH_586, SALSA20_586) y módulos kvm.ko / kvm-intel.ko en los ZIPs sovr-3.4-kk.',
              en: 'Backported sch_fq_codel (default) + TCP Westwood + hardened sysctls (rp_filter=1, syncookies, rfc1337), x86-accelerated crypto (AES_586, SHA256, SERPENT_SSE2, TWOFISH_586, SALSA20_586), and kvm.ko / kvm-intel.ko modules in sovr-3.4-kk ZIPs.'
            }
          }
        ]
      },
      {
        id: 'roms',
        num: '06',
        title: { es: 'Matriz de ROMs y ROM SOVR Privada', en: 'Supported ROM Matrix & Private SOVR ROM' },
        lead: {
          es: 'Tres ecosistemas validados en hardware real junto al arranque experimental de la primera ROM SOVR.',
          en: 'Three ecosystems verified on real hardware alongside the first experimental SOVR ROM.'
        },
        items: [
          {
            label: { es: 'TW 4.4.2 & CM11 4.4.4', en: 'TW 4.4.2 & CM11 4.4.4' },
            text: {
              es: 'Rama sovr-3.4-kk: TouchWiz 4.4.2 (P5210XXUBPF1) verificado en hardware en SELinux Enforcing, arranque en frío de 24 s y SuperSU v2.82 SR5; CM11 / LOS 11 verificado con los 9 módulos .ko y sdcardfs.',
              en: 'Branch sovr-3.4-kk: TouchWiz 4.4.2 (P5210XXUBPF1) hardware-verified in SELinux Enforcing, 24 s cold boot & SuperSU v2.82 SR5; CM11 / LOS 11 boot-verified with all 9 .ko modules and sdcardfs.'
            }
          },
          {
            label: { es: 'LineageOS 14.1 (7.1.2)', en: 'LineageOS 14.1 (7.1.2)' },
            text: {
              es: 'Rama sovr-3.4-n: verificado en hardware con arranque en frío SELinux Enforcing v30, cero errores en Netd, drivers integrados y root addonsu-14.1-x86.',
              en: 'Branch sovr-3.4-n: hardware-verified cold-boot SELinux Enforcing v30, zero Netd errors, built-in monolithic drivers & addonsu-14.1-x86 root.'
            }
          },
          {
            label: { es: 'ROM SOVR (Privada)', en: 'SOVR ROM (Private)' },
            text: {
              es: 'Primera ROM SOVR propia iniciada sobre santos10wifi. Permanece en desarrollo privado en fase experimental mientras evalúo arquitectura y base.',
              en: 'First custom SOVR ROM started for santos10wifi. Currently kept in private experimental development while evaluating architecture and base.'
            }
          }
        ]
      }
    ],
    commitTimeline: [
      { sha: '7067224', date: '2026-12-06', tag: 'sovr-3.4-n', text: { es: 'Fade PWM cuadrático a 200 Hz mediante hrtimer para LEDs de teclas táctiles.', en: '200 Hz hrtimer quadratic-gamma PWM fade for capacitive touchkey LEDs.' } },
      { sha: '5b511c9', date: '2026-12-05', tag: 'audio', text: { es: 'SOVR Sound 2.0 sobre Wolfson WM1811: drc_mode, hp_balance y lectura status.', en: 'SOVR Sound 2.0 on Wolfson WM1811: drc_mode, hp_balance & live status sysfs.' } },
      { sha: '1d56365', date: '2026-12-04', tag: 'vfs', text: { es: 'Backport completo de setns() para namespaces mount y mejoras de permisos /proc.', en: 'Backported full mount-namespace setns() support and /proc permission checks.' } },
      { sha: '5f17d81', date: '2026-11-29', tag: 'v4.3', text: { es: 'Lanzamiento público v4.3: TouchWiz 4.4.2, CM11 4.4.4 y LineageOS 14.1 Enforcing + ZIPs TWRP y KVM.', en: 'Public v4.3 launch: TouchWiz 4.4.2, CM11 4.4.4 & LineageOS 14.1 Enforcing + TWRP ZIPs & KVM.' } },
      { sha: '12789ad', date: '2026-11-28', tag: 'security', text: { es: 'Cierre de 40+ CVEs (Bad Binder, Dirty COW, BlueBorne, SACK Panic, AF_PACKET) + GCC 5.5.0 SSP-Strong.', en: 'Closed 40+ CVEs (Bad Binder, Dirty COW, BlueBorne, SACK Panic, AF_PACKET) + GCC 5.5.0 SSP-Strong.' } },
      { sha: 'fe73ae9', date: '2026-11-27', tag: 'sound', text: { es: 'Motor de audio SOVR Wolfson WM1811 (OSR 128x, DAC Direct, FLL, EQ 5 bandas y ganancia HP).', en: 'SOVR Wolfson WM1811 audiophile sound engine (128x OSR, DAC Direct, FLL, 5-band EQ & HP gain).' } },
      { sha: '8184530', date: '2026-11-27', tag: 'net/mm', text: { es: 'Backports fq_codel, F2FS, LZ4 ZRAM, planificador ROW, GPU_BURST y KSM deferred_timer.', en: 'Backported fq_codel, F2FS, LZ4 ZRAM, ROW I/O, GPU_BURST & deferred_timer KSM.' } },
      { sha: '55cfcd5', date: '2026-11-26', tag: 'rebase', text: { es: 'Rebase completo desde Samsung OSRC 3.4.34 hasta Linux 3.4.113 upstream.', en: 'Full rebase from Samsung OSRC 3.4.34 up to upstream Linux 3.4.113.' } }
    ],
    hardwareGroups: [
      {
        category: 'soc',
        title: { es: 'SoC & Memoria', en: 'SoC & Memory' },
        rows: [
          {
            label: { es: 'SoC / CPU', en: 'SoC / CPU' },
            part: 'Intel Atom Z2560 (Clover Trail+ · 32 nm)',
            note: { es: 'Dual-Core Saltwell 4 hilos x86 @ 1.60 GHz (PAE + NX)', en: 'Dual-Core Saltwell 4-thread x86 @ 1.60 GHz (PAE + NX)' }
          },
          {
            label: { es: 'GPU', en: 'GPU' },
            part: 'Imagination PowerVR SGX544MP2',
            note: { es: '2 núcleos @ 400 MHz (533 MHz GPU_BURST en SOVR)', en: '2 cores @ 400 MHz (533 MHz GPU_BURST in SOVR)' }
          },
          {
            label: { es: 'RAM & Flash', en: 'RAM & Flash' },
            part: '1 GB LPDDR2 · 16 / 32 GB eMMC',
            note: { es: 'Ranura microSD dedicada (hasta 64 GB)', en: 'Dedicated microSD slot' }
          }
        ]
      },
      {
        category: 'display',
        title: { es: 'Pantalla & Táctil', en: 'Display & Touch' },
        rows: [
          {
            label: { es: 'Panel TFT (Multilote)', en: 'TFT Panel (Multi-source)' },
            part: '10.1" WXGA 1280×800 · SDC / BOE / AUO',
            note: { es: 'Puente MIPI-LVDS Toshiba TC358764 + mDNIe CMC624 + LP8553', en: 'Toshiba TC358764 MIPI-LVDS + CMC624 mDNIe + LP8553 backlight' }
          },
          {
            label: { es: 'Touch IC & Teclas', en: 'Touch IC & Keys' },
            part: 'Atmel maXTouch mXT1188S',
            note: { es: 'Digitalizador I2C + botones capacitivos con PWM 200 Hz', en: 'I2C touchscreen + capacitive keys with 200 Hz PWM fade' }
          }
        ]
      },
      {
        category: 'power',
        title: { es: 'Energía, Carga & MHL', en: 'Power, Charging & MHL' },
        rows: [
          {
            label: { es: 'PMIC & Fuel Gauge', en: 'PMIC & Fuel Gauge' },
            part: 'Intel MSIC + Maxim MAX17050',
            note: { es: 'PMIC Clover Trail+ (+ reg. MAX8893/NCP6914) y Coulomb counter', en: 'Clover Trail+ PMIC (+ MAX8893/NCP6914) & Coulomb fuel gauge' }
          },
          {
            label: { es: 'IF-PMIC & MHL', en: 'IF-PMIC & MHL' },
            part: 'Maxim MAX77693 + Silicon Image SiI8246 / SiI9234',
            note: { es: 'Cargador, MUIC, OTG y salida HDMI MHL por Micro-USB 2.0', en: 'Charger, MUIC, USB OTG & MHL HDMI output via Micro-USB 2.0' }
          },
          {
            label: { es: 'Batería', en: 'Battery' },
            part: '6800 mAh Li-Ion (ELENTEC)',
            note: { es: 'Carga rápida USB y soporte CDP activados en SOVR', en: 'USB fast-charge & CDP charging enabled in SOVR' }
          }
        ]
      },
      {
        category: 'audio',
        title: { es: 'Audio & Háptica', en: 'Audio & Haptics' },
        rows: [
          {
            label: { es: 'Códec Audio', en: 'Audio Codec' },
            part: 'Wolfson Microelectronics WM1811 (wm8994)',
            note: { es: 'DAC/Amp Hi-Fi controlado por /sys/kernel/sovr_sound/ y jack 3.5 mm', en: 'DAC/Amp tuned via /sys/kernel/sovr_sound/ + 3.5 mm jack & stereo speakers' }
          },
          {
            label: { es: 'Vibrador', en: 'Vibrator' },
            part: 'Motor háptico vía MAX77693',
            note: { es: 'Controlado desde board-santos10-vibrator', en: 'Driven via MAX77693 haptic rail' }
          }
        ]
      },
      {
        category: 'sensors',
        title: { es: 'Sensores & IR', en: 'Sensors & IR' },
        rows: [
          {
            label: { es: 'Acelerómetro & Brújula', en: 'Accel & Compass' },
            part: 'STMicroelectronics K2DH + Yamaha YAS532',
            note: { es: 'Acelerómetro I2C 3 ejes y magnetómetro YAS_ORI', en: '3-axis I2C accelerometer & YAS_ORI magnetometer' }
          },
          {
            label: { es: 'Luz, IR Blaster & Hall', en: 'Light, IR Blaster & Hall' },
            part: 'ROHM BH1730FVC + ABOV MC96 + Sensor Hall',
            note: { es: 'Luz ambiental I2C, emisor infrarrojo TV/Peel y funda magnética', en: 'I2C ambient light, IR remote blaster & Book Cover Hall sensor' }
          }
        ]
      },
      {
        category: 'camera',
        title: { es: 'Cámaras (Intel AtomISP)', en: 'Cameras (Intel AtomISP)' },
        rows: [
          {
            label: { es: 'Trasera & Frontal', en: 'Rear & Front' },
            part: 'Samsung S5K5CCGX (3.15 MP) + Dongbu DB8131M (1.3 MP)',
            note: { es: 'ISP Intel AtomISP CSS 1.5 · Foco fijo, sin flash LED', en: 'Intel AtomISP CSS 1.5 ISP · Fixed focus, no rear LED flash' }
          }
        ]
      },
      {
        category: 'connectivity',
        title: { es: 'Conectividad', en: 'Connectivity' },
        rows: [
          {
            label: { es: 'Wi-Fi / BT / GNSS', en: 'Wi-Fi / BT / GNSS' },
            part: 'Broadcom BCM4334 + Receptor GPS/GLONASS',
            note: { es: 'Wi-Fi 4 802.11n dual-band, BT 4.0 LE y GNSS (solo Wi-Fi)', en: 'Dual-band Wi-Fi 4 802.11n, BT 4.0 LE & GNSS (Wi-Fi only)' }
          }
        ]
      }
    ]
  },

  {
    id: 'tab-a8',
    name: 'Samsung Galaxy Tab A8',
    codename: 'gta8 / gta8wifi',
    models: 'SM-X200 (Wi-Fi) / SM-X205 (LTE)',
    statusType: 'wip',
    statusBadge: {
      es: 'v1.1 · En desarrollo',
      en: 'v1.1 · In Development'
    },
    upstreamBase: {
      es: 'Samsung OSRC SM-X200 DYG6 (Linux 4.14.199, Android 14)',
      en: 'Samsung OSRC SM-X200 DYG6 (Linux 4.14.199, Android 14)'
    },
    toolchain: 'Android Clang 11.0.1 (ABI socko) · Proton Clang 13',
    kernelBase: 'Linux 4.14.199-sovr',
    repoUrl: null,
    releasesUrl: null,
    summary: {
      es: 'Basado directamente en el código fuente oficial Samsung OSRC DYG6 (Linux 4.14.199). Limpieza de telemetría OEM y minidumps, tuning específico para Cortex-A75, backport de EROFS con NEON LZ4, desbloqueo de aceleradores cripto ARM64, ZRAM ZSTD + Maple I/O y parcheo AVB en ramdisk.',
      en: 'Built directly on official Samsung OSRC DYG6 sources (Linux 4.14.199). Strips OEM telemetry and minidumps while adding Cortex-A75 compiler tuning, native EROFS with NEON LZ4, ARM64 hardware crypto acceleration, ZSTD ZRAM + Maple I/O, and automatic ramdisk AVB patching.'
    },
    gallery: {
      defaultModel: 'tab-a8',
      models: [
        {
          key: 'tab-a8',
          label: 'Galaxy Tab A8',
          codename: 'gta8 / gta8wifi',
          modelCode: 'SM-X200 / SM-X205',
          colors: [
            { id: 'dark-gray', name: 'Dark Gray', hex: '#464a50' },
            { id: 'silver', name: 'Silver', hex: '#cfd3d8' },
            { id: 'pink-gold', name: 'Pink Gold', hex: '#dbb9b0' }
          ]
        }
      ]
    },
    kernelSections: [
      {
        id: 'base',
        num: '01',
        title: { es: 'Base Samsung OSRC, Compilador y Debloat', en: 'Samsung OSRC Base, Compiler & Debloat' },
        lead: {
          es: 'Limpieza profunda sobre la base oficial DYG6 manteniendo compatibilidad ABI con los módulos socko.',
          en: 'Deep cleanup over official DYG6 sources while keeping ABI compatibility with socko modules.'
        },
        items: [
          {
            label: { es: 'Base & Toolchain', en: 'Base & Toolchain' },
            text: {
              es: 'Stock Samsung OSRC SM-X200_EUR_14 DYG6 (Linux 4.14.199); v1.0-clean compilado con Proton Clang 13 y builds v1.1 alineados con Android Clang 11.0.1 + LLD 11.0.1 para módulos propietarios Unisoc (mali_gondul.ko, sprdwl_ng.ko, sprd_camera.ko).',
              en: 'Stock Samsung OSRC SM-X200_EUR_14 DYG6 (Linux 4.14.199); v1.0-clean built on Proton Clang 13 and v1.1 builds aligned to Android Clang 11.0.1 + LLD 11.0.1 for proprietary Unisoc modules (mali_gondul.ko, sprdwl_ng.ko, sprd_camera.ko).'
            }
          },
          {
            label: { es: 'Cortex-A75 & Debloat', en: 'Cortex-A75 & Debloat' },
            text: {
              es: 'Commit 3e5e7ce: ajuste específico del compilador para núcleos Cortex-A75 del Tiger T618 junto a purga agresiva de telemetría OEM, logs de depuración y minidumps.',
              en: 'Commit 3e5e7ce: compiler tuning targeting the Tiger T618 Cortex-A75 cores alongside stripping of OEM telemetry, debug bloat, and minidumps.'
            }
          }
        ]
      },
      {
        id: 'erofs-crypto',
        num: '02',
        title: { es: 'EROFS NEON, Cripto ARM64 y Memoria', en: 'EROFS NEON, ARM64 Crypto & Memory' },
        lead: {
          es: 'Aceleración por hardware y mejoras de almacenamiento para exprimir 3–4 GB de RAM y eMMC 5.1.',
          en: 'Hardware acceleration and storage/memory improvements for 3–4 GB RAM and eMMC 5.1.'
        },
        items: [
          {
            label: { es: 'EROFS + NEON LZ4', en: 'EROFS + NEON LZ4' },
            text: {
              es: 'Commit 3fe966b: backport de EROFS nativo con descompresión LZ4 acelerada mediante instrucciones SIMD NEON ARMv8.',
              en: 'Commit 3fe966b: backported native EROFS with ARMv8 NEON-accelerated LZ4 decompression.'
            }
          },
          {
            label: { es: 'Cripto Hardware ARM64', en: 'ARM64 Hardware Crypto' },
            text: {
              es: 'Commit ccaca79: desbloqueo de los aceleradores criptográficos ARMv8 por hardware del SoC para cifrado de almacenamiento y red.',
              en: 'Commit ccaca79: unlocked ARMv8 hardware crypto accelerators for storage and network encryption.'
            }
          },
          {
            label: { es: 'ZSTD + Maple (v1.1)', en: 'ZSTD + Maple (v1.1)' },
            text: {
              es: 'Compresión ZRAM ZSTD y planificador de E/S Maple optimizado para colas síncronas/asíncronas en flash eMMC 5.1.',
              en: 'ZSTD ZRAM compression paired with the Maple I/O scheduler tuned for eMMC 5.1 flash queues.'
            }
          }
        ]
      },
      {
        id: 'root-avb',
        num: '03',
        title: { es: 'KernelSU-Next y Parcheo AVB en Ramdisk', en: 'KernelSU-Next & Ramdisk AVB Patching' },
        lead: {
          es: 'Despliegue limpio mediante AnyKernel3 sin tocar particiones de sistema.',
          en: 'Clean AnyKernel3 deployment without modifying system partitions.'
        },
        items: [
          {
            label: { es: 'KernelSU-Next & ksud', en: 'KernelSU-Next & ksud' },
            text: {
              es: 'Integración de KernelSU-Next y copia automática del demonio ksud a /data/adb/ksud durante la instalación.',
              en: 'Integrated KernelSU-Next with automatic installation of the ksud daemon into /data/adb/ksud.'
            }
          },
          {
            label: { es: 'Parche AVB & fstrim', en: 'AVB Patch & fstrim' },
            text: {
              es: 'Commit 9eb05d1: eliminación automática de flags avb / avb_keys y dm-verity sobre fstab.ums512_25c10 en el ramdisk al flashear, más fstrim sobre /data.',
              en: 'Commit 9eb05d1: strips avb / avb_keys and dm-verity flags from ramdisk fstab.ums512_25c10 on flash, plus /data fstrim.'
            }
          }
        ]
      },
      {
        id: 'multibatch',
        num: '04',
        title: { es: 'Paneles Multilote y Veredicto Radio FM', en: 'Multi-Batch Panels & FM Radio Verdict' },
        lead: {
          es: 'Soporte hardware completo entre revisiones de fábrica y hallazgo físico sobre el chip FM.',
          en: 'Full factory panel coverage and hardware verdict on the onboard FM tuner.'
        },
        items: [
          {
            label: { es: 'Lotes LCD & Touch', en: 'LCD & Touch Batches' },
            text: {
              es: 'Compatibilidad verificada con Himax (HX83102E), Novatek (NT36523B / NT36xxx) y FocalTech (FT8201AB / FTS-OT10).',
              en: 'Verified coverage across Himax (HX83102E), Novatek (NT36523B / NT36xxx) & FocalTech (FT8201AB / FTS-OT10).'
            }
          },
          {
            label: { es: 'Radio FM (Marlin3)', en: 'FM Radio (Marlin3)' },
            text: {
              es: 'El combo Unisoc Marlin3 (SC2355) integra físicamente un chip receptor de radio FM, pero tras investigar a fondo sprd_fm.ko, HybridRadio y el HAL de audio se comprobó que en la placa de la Tab A8 no está conectado a nada (sin pista de antena ni ruta RF), así que nunca podrá funcionar físicamente. Nodo fantasma deshabilitado en ccaca79.',
              en: 'The Unisoc Marlin3 (SC2355) combo IC physically integrates an FM radio receiver, but deep investigation across sprd_fm.ko, HybridRadio, and the audio HAL proved it is not wired to anything on the Tab A8 PCB (no antenna or RF path), so it can never physically work. Ghost FM node cleanly disabled in ccaca79.'
            }
          }
        ]
      }
    ],
    commitTimeline: [
      { sha: '3fe966b', date: '2026-11-10', tag: 'fs/erofs', text: { es: 'Backport de EROFS nativo con aceleración ARMv8 NEON LZ4.', en: 'Backported native EROFS with ARMv8 NEON LZ4 acceleration.' } },
      { sha: '3e5e7ce', date: '2026-11-10', tag: 'perf', text: { es: 'Tuning del compilador para Cortex-A75 y purga de telemetría OEM / minidumps.', en: 'Cortex-A75 compiler tuning and OEM telemetry / minidump bloat removal.' } },
      { sha: 'ccaca79', date: '2026-11-01', tag: 'crypto', text: { es: 'Desbloqueo de aceleradores criptográficos hardware ARM64 y retirada del nodo FM fantasma (sin conexión física en placa).', en: 'Unlocked ARM64 hardware crypto accelerators and removed the ghost FM node (unwired on PCB).' } },
      { sha: '45cc2ba', date: '2026-11-01', tag: 'v1.1', text: { es: 'SOVR Kernel v1.1 con ZSTD ZRAM, planificador Maple, KernelSU-Next y pruebas iniciales de radio FM.', en: 'SOVR Kernel v1.1 with ZSTD ZRAM, Maple I/O, KernelSU-Next & initial FM radio testing.' } },
      { sha: '9eb05d1', date: '2026-10-31', tag: 'ak3', text: { es: 'Parcheo automático de AVB y dm-verity sobre fstab.ums512_25c10 al flashear.', en: 'Automatic AVB and dm-verity stripping on ramdisk fstab.ums512_25c10 at flash time.' } },
      { sha: '2436396', date: '2026-10-31', tag: 'v1.0-clean', text: { es: 'Primer build limpio v1.0-clean sobre Proton Clang 13 con purga de debug bloat.', en: 'Initial v1.0-clean build on Proton Clang 13 with debug bloat purged.' } },
      { sha: 'c580937', date: '2026-09-28', tag: 'base', text: { es: 'Importación de la base oficial Samsung SM-X200 DYG6 (Linux 4.14.199).', en: 'Initial import of official Samsung SM-X200 DYG6 base (Linux 4.14.199).' } }
    ],
    hardwareGroups: [
      {
        category: 'soc',
        title: { es: 'SoC & Memoria', en: 'SoC & Memory' },
        rows: [
          {
            label: { es: 'SoC / CPU', en: 'SoC / CPU' },
            part: 'Unisoc Tiger T618 (UMS512 / 12 nm)',
            note: { es: '2× Cortex-A75 @ 2.0 GHz + 6× Cortex-A55 @ 2.0 GHz', en: '2× Cortex-A75 @ 2.0 GHz + 6× Cortex-A55 @ 2.0 GHz' }
          },
          {
            label: { es: 'GPU', en: 'GPU' },
            part: 'ARM Mali-G52 MP2',
            note: { es: '2 núcleos @ 850 MHz (mali_gondul.ko)', en: '2 cores @ 850 MHz (mali_gondul.ko)' }
          },
          {
            label: { es: 'RAM & Flash', en: 'RAM & Flash' },
            part: '3 / 4 GB LPDDR4X · 32 / 64 / 128 GB eMMC 5.1',
            note: { es: 'Ranura microSDXC dedicada', en: 'Dedicated microSDXC slot' }
          }
        ]
      },
      {
        category: 'display',
        title: { es: 'Pantalla & Táctil', en: 'Display & Touch' },
        rows: [
          {
            label: { es: 'Panel LCD (Multilote)', en: 'LCD Panel (Multi-source)' },
            part: 'Himax HX83102E / Novatek NT36523B / FocalTech FT8201AB',
            note: { es: '10.5" TFT WUXGA 1920×1200 (16:10) · Paneles INX / HSD / BOE', en: '10.5" TFT WUXGA 1920×1200 (16:10) · INX / HSD / BOE' }
          },
          {
            label: { es: 'Touch IC (In-cell)', en: 'Touch IC (In-cell)' },
            part: 'Himax HX83102 / Novatek NT36xxx / FocalTech FTS-OT10',
            note: { es: 'Tab_A8_tp.dtsi · Hasta 10 puntos multitáctiles', en: 'Tab_A8_tp.dtsi · 10-point multi-touch' }
          }
        ]
      },
      {
        category: 'power',
        title: { es: 'Energía & Carga', en: 'Power & Charging' },
        rows: [
          {
            label: { es: 'PMIC Principal', en: 'Main PMIC' },
            part: 'Unisoc SC2730 + Sub-PMIC SC2703',
            note: { es: 'Reguladores, RTC, Fuel Gauge, controlador USB-C CC y backlight', en: 'Regulators, RTC, Fuel Gauge, USB-C CC controller & backlight' }
          },
          {
            label: { es: 'IC Carga (Multilote)', en: 'Charger IC (Multi-source)' },
            part: 'TI BQ25890 / SGMicro SGM4154x / Silergy SY6970',
            note: { es: 'Carga rápida AFC 15 W vía gpio_afc + 4 termistores NTC', en: '15 W AFC fast charging via gpio_afc + 4 NTC thermistors' }
          },
          {
            label: { es: 'Batería & USB', en: 'Battery & USB' },
            part: '7040 mAh Li-Po · USB-C 2.0',
            note: { es: 'Carga adaptativa AFC 15 W', en: '15 W AFC adaptive charging' }
          }
        ]
      },
      {
        category: 'audio',
        title: { es: 'Audio', en: 'Audio' },
        rows: [
          {
            label: { es: 'Códec Audio', en: 'Audio Codec' },
            part: 'Unisoc SC2730 Audio Codec + VBC v4',
            note: { es: 'Matriz de micrófonos y salida Jack 3.5 mm', en: 'Microphone array & 3.5 mm headphone jack' }
          },
          {
            label: { es: 'Quad Smart PA', en: 'Quad Smart PA' },
            part: '4× Awinic AW88266A',
            note: { es: '4 chips I2C dedicados (0x34–0x37) para 4 altavoces Dolby Atmos', en: '4 dedicated I2C amplifiers (0x34–0x37) for quad Dolby Atmos speakers' }
          }
        ]
      },
      {
        category: 'sensors',
        title: { es: 'Sensores & Seguridad', en: 'Sensors & Security' },
        rows: [
          {
            label: { es: 'Sensor Hub & IMU', en: 'Sensor Hub & IMU' },
            part: 'SharkL5Pro Hub + Bosch BMI320',
            note: { es: 'Coprocesador de sensores + IMU de 6 ejes', en: 'Sensor co-processor + 6-axis IMU' }
          },
          {
            label: { es: 'Brújula & Luz', en: 'Compass & ALS' },
            part: 'MEMSIC MMC5603 + ams TCS3430',
            note: { es: 'Magnetómetro 3 ejes y sensor de luz ambiental', en: '3-axis magnetometer & ambient light sensor' }
          },
          {
            label: { es: 'SAR, Hall & Seguridad', en: 'SAR, Hall & Security' },
            part: 'Semtech SX933x / HX9031A + Hall + Samsung GuardianM',
            note: { es: 'Proximidad SAR, funda magnética (ap_gpio 84) y keystore SPI', en: 'SAR grip, Book Cover Hall (ap_gpio 84) & SPI keystore' }
          }
        ]
      },
      {
        category: 'camera',
        title: { es: 'Cámaras', en: 'Cameras' },
        rows: [
          {
            label: { es: 'Trasera & Frontal', en: 'Rear & Front' },
            part: '8 MP AF (Trasera) + 5 MP FF (Frontal)',
            note: { es: 'ISP Unisoc R7P0 (sprd_camera.ko) · Sin flash LED trasero', en: 'Unisoc R7P0 ISP (sprd_camera.ko) · No rear LED flash' }
          }
        ]
      },
      {
        category: 'connectivity',
        title: { es: 'Conectividad', en: 'Connectivity' },
        rows: [
          {
            label: { es: 'Wi-Fi / BT / GNSS', en: 'Wi-Fi / BT / GNSS' },
            part: 'Unisoc Marlin3 (SC2355)',
            note: { es: 'Wi-Fi 5 ac dual-band, BT 5.0 y GPS/GLONASS/Galileo (FM en silicio sin conectar en PCB)', en: 'Dual-band Wi-Fi 5 ac, BT 5.0 & GPS/GLONASS/Galileo (on-die FM unwired on PCB)' }
          },
          {
            label: { es: 'Módem LTE', en: 'LTE Modem' },
            part: 'Módem 4G LTE integrado (solo SM-X205)',
            note: { es: 'Deshabilitado en SM-X200 mediante overlay wifionly', en: 'Disabled on SM-X200 via wifionly overlay' }
          }
        ]
      }
    ]
  }
];
