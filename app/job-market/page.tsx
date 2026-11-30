"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import styles from "./job-market.module.css";

interface AnalyticsData {
  generated_at_utc: string;
  kpis: {
    total_scanned_linkedin: number;
    total_jobs: number;
    remote_jobs: number;
    remote_rate_pct: number;
    unique_companies: number;
    unique_skills_matched: number;
    avg_skills_per_job: number;
    salary_records: number;
    median_salary_usd: number;
    p75_salary_usd: number;
  };
  remote_stat_test: {
    chi2: number;
    df: number;
    cramers_v: number;
    significant_at_05: boolean;
  };
  salary_ttest: {
    remote_mean_usd: number;
    onsite_mean_usd: number;
    remote_median_usd: number;
    onsite_median_usd: number;
    diff_usd: number;
    t_stat: number;
    significant_at_05: boolean;
  };
  top_skills: {
    skill_name: string;
    skill_category: string;
    job_count: number;
    market_share_pct: number;
    demand_rank: number;
    median_salary_usd: number | null;
  }[];
  tracks: {
    role_track: string;
    total_postings: number;
    remote_postings: number;
    onsite_postings: number;
    remote_rate_pct: number;
    median_salary_usd: number;
    p75_salary_usd: number;
    salary_n: number;
  }[];
  co_occurrences: {
    skill_a: string;
    skill_b: string;
    co_occurrences: number;
    lift: number;
  }[];
  skills_by_track: Record<
    string,
    { skill_name: string; skill_category: string; job_count: number }[]
  >;
  sample_jobs: {
    job_id: string;
    title: string;
    company: string;
    role_track: string;
    experience_level: string;
    work_mode: string;
    location: string;
    salary_usd: number;
    url: string;
    skills_list: string[];
  }[];
}

const fmtUsd = (n: number) => `$${Math.round(n / 1000)}K`;

export default function JobMarketDashboardPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState<"en" | "ar">("en");

  useEffect(() => {
    fetch("/data/analytics.json")
      .then((r) => r.json())
      .then((d: AnalyticsData) => setData(d))
      .catch(console.error);
  }, []);

  const displayedSkills = useMemo(() => {
    if (!data) return [];
    if (selectedTrack === "All") {
      return data.top_skills.slice(0, 10).map((s) => ({
        name: s.skill_name,
        count: s.job_count,
      }));
    }
    return (data.skills_by_track[selectedTrack] || []).slice(0, 10).map((s) => ({
      name: s.skill_name,
      count: s.job_count,
    }));
  }, [data, selectedTrack]);

  const maxSkillCount = useMemo(
    () => Math.max(1, ...displayedSkills.map((s) => s.count)),
    [displayedSkills]
  );

  const maxTrackSalary = useMemo(
    () => (data ? Math.max(1, ...data.tracks.map((t) => t.p75_salary_usd)) : 1),
    [data]
  );

  const filteredJobs = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    return data.sample_jobs
      .filter((j) => selectedTrack === "All" || j.role_track === selectedTrack)
      .filter(
        (j) =>
          !q ||
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.skills_list.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 15);
  }, [data, selectedTrack, search]);

  if (!data) {
    return (
      <main className={styles.shell}>
        <p className={styles.loading}>Loading 124K LinkedIn SQLite analytics payload...</p>
      </main>
    );
  }

  const isAr = lang === "ar";
  const highestRemoteTrack = [...data.tracks].sort(
    (a, b) => b.remote_rate_pct - a.remote_rate_pct
  )[0];
  const topPair = data.co_occurrences[0];

  return (
    <main className={styles.shell} dir={isAr ? "rtl" : "ltr"}>
      <div className={styles.backRow}>
        <Link href="/#projects" className={styles.backLink}>
          {isAr ? "← العودة للبورتفوليو" : "← Back to Portfolio"}
        </Link>
        <div className={styles.topActions}>
          <a
            href="https://github.com/moaazali3/tech-job-market-analyzer"
            target="_blank"
            rel="noreferrer"
            className={styles.repoLink}
          >
            GitHub Source ↗
          </a>
          <button
            type="button"
            className={`${styles.tabBtn} ${styles.tabBtnActive}`}
            onClick={() => setLang(isAr ? "en" : "ar")}
          >
            {isAr ? "English" : "العربية"}
          </button>
        </div>
      </div>

      <header className={styles.topBar}>
        <div>
          <div className={styles.eyebrow}>
            {isAr
              ? "تحليل 123,849 إعلان من LinkedIn · Python ETL · SQLite Star-Schema"
              : "123,849 LinkedIn Postings · Python ETL · SQLite Star-Schema · Statistics"}
          </div>
          <h1 className={styles.h1}>
            {isAr
              ? "محلل سوق الوظائف التقنية والرواتب (دليل المطور العربي)"
              : "Tech Job Market & Salary Intelligence"}
          </h1>
          <p className={styles.sub}>
            {isAr
              ? "تحليل إحصائي لـ 5,855 وظيفة تقنية وبيانات حقيقية من LinkedIn لمساعدة المطورين ومحللي البيانات العرب على استهداف أعلى المهارات طلباً وفرص العمل عن بُعد بالدولار."
              : "Statistical analysis of 5,855 verified Tech & Data roles filtered from 123,849 LinkedIn postings—benchmarking USD salaries, remote parity, and high-lift skill combinations for MENA & global engineers."}
          </p>
        </div>
        <div className={styles.metaPill}>
          <span className={styles.dot} />
          <span>
            {data.kpis.total_jobs.toLocaleString()} {isAr ? "وظيفة تقنية" : "tech roles"} ·{" "}
            {data.kpis.salary_records.toLocaleString()} {isAr ? "راتب موثق" : "salaries"}
          </span>
        </div>
      </header>

      {/* KPI Grid */}
      <section className={styles.kpiGrid} aria-label="Key Metrics">
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>
            {isAr ? "الوظائف التقنية المحللة" : "Verified Tech Roles"}
          </div>
          <div className={styles.kpiValue}>{data.kpis.total_jobs.toLocaleString()}</div>
          <div className={styles.kpiNote}>
            {isAr
              ? `من أصل ${data.kpis.total_scanned_linkedin.toLocaleString()} إعلان (${data.kpis.unique_companies.toLocaleString()} شركة)`
              : `Filtered from ${data.kpis.total_scanned_linkedin.toLocaleString()} postings (${data.kpis.unique_companies.toLocaleString()} companies)`}
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>
            {isAr ? "وسيط الراتب السنوي (USD)" : "Median Annual Salary"}
          </div>
          <div className={styles.kpiValue}>${data.kpis.median_salary_usd.toLocaleString()}</div>
          <div className={styles.kpiNote}>
            {isAr
              ? `الربع الأعلى P75: $${data.kpis.p75_salary_usd.toLocaleString()} (عينة ${data.kpis.salary_records.toLocaleString()})`
              : `75th percentile: $${data.kpis.p75_salary_usd.toLocaleString()} (n=${data.kpis.salary_records.toLocaleString()})`}
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>
            {isAr ? "نسبة العمل عن بُعد (Remote)" : "Remote Eligibility"}
          </div>
          <div className={styles.kpiValue}>{data.kpis.remote_rate_pct}%</div>
          <div className={styles.kpiNote}>
            {isAr
              ? `${data.kpis.remote_jobs.toLocaleString()} وظيفة Remote متاحة`
              : `${data.kpis.remote_jobs.toLocaleString()} remote-allowed tech roles`}
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>
            {isAr ? "أعلى مهارة طلباً" : "Most Demanded Skill"}
          </div>
          <div className={styles.kpiValue}>{data.top_skills[0]?.skill_name || "—"}</div>
          <div className={styles.kpiNote}>
            {isAr
              ? `مطلوبة في ${data.top_skills[0]?.market_share_pct}% من الوظائف`
              : `Appears in ${data.top_skills[0]?.market_share_pct}% of tech postings`}
          </div>
        </div>
      </section>

      {/* Statistical Insight Banner */}
      <section className={styles.statCallout} aria-label="Statistical Findings">
        <div>
          <strong>
            {isAr
              ? "الخلاصة للمطور العربي (اختبار Welch's t-test للرواتب):"
              : "MENA Remote Career Insight (Welch's t-test):"}
          </strong>{" "}
          {isAr
            ? `وظائف الـ Remote لا تدفع أقل من العمل المكتبي (وسيط Remote $${data.salary_ttest.remote_median_usd.toLocaleString()} مقابل $${data.salary_ttest.onsite_median_usd.toLocaleString()} للمكتبي). أعلى مسار في فرص الـ Remote هو ${highestRemoteTrack?.role_track} بنسبة ${highestRemoteTrack?.remote_rate_pct}%.`
            : `Remote roles show zero salary penalty vs. on-site (Remote median $${data.salary_ttest.remote_median_usd.toLocaleString()} vs. On-site $${data.salary_ttest.onsite_median_usd.toLocaleString()}). Highest remote share: ${highestRemoteTrack?.role_track} (${highestRemoteTrack?.remote_rate_pct}%).`}
        </div>
        <div className={styles.statFormula}>
          t = {data.salary_ttest.t_stat} · χ² = {data.remote_stat_test.chi2} (V ={" "}
          {data.remote_stat_test.cramers_v})
        </div>
      </section>

      {/* Role Track Filter */}
      <div className={styles.trackTabs} role="group" aria-label="Filter by role track">
        <button
          type="button"
          className={`${styles.tabBtn} ${selectedTrack === "All" ? styles.tabBtnActive : ""}`}
          onClick={() => setSelectedTrack("All")}
        >
          {isAr
            ? `كل المسارات (${data.kpis.total_jobs.toLocaleString()})`
            : `All Tracks (${data.kpis.total_jobs.toLocaleString()})`}
        </button>
        {data.tracks.map((t) => (
          <button
            key={t.role_track}
            type="button"
            className={`${styles.tabBtn} ${
              selectedTrack === t.role_track ? styles.tabBtnActive : ""
            }`}
            onClick={() => setSelectedTrack(t.role_track)}
          >
            {t.role_track} ({t.total_postings.toLocaleString()})
          </button>
        ))}
      </div>

      {/* Charts Row (Crisp Pure Vector Bars) */}
      <section className={styles.grid2}>
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.panelTitle}>
              {isAr
                ? `أكثر المهارات طلباً (${selectedTrack === "All" ? "كل المسارات" : selectedTrack})`
                : `Top Demanded Skills (${selectedTrack === "All" ? "All Tracks" : selectedTrack})`}
            </h2>
            <span className={styles.panelSub}>SQL RANK() OVER ()</span>
          </div>
          <div className={styles.barList} dir="ltr">
            {displayedSkills.map((item, idx) => (
              <div key={item.name} className={styles.barRow}>
                <span className={styles.barLabel}>{item.name}</span>
                <div className={styles.barTrack}>
                  <div
                    className={idx < 3 ? styles.barFillAccent : styles.barFillNavy}
                    style={{ width: `${(item.count / maxSkillCount) * 100}%` }}
                  />
                </div>
                <span className={styles.barValue}>{item.count.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.panelTitle}>
              {isAr
                ? "الرواتب السنوية حسب المسار (الوسيط و P75)"
                : "Annual Salary Benchmarks by Track (Median vs. P75)"}
            </h2>
            <span className={styles.panelSub}>n = {data.kpis.salary_records.toLocaleString()}</span>
          </div>
          <div className={styles.barList} dir="ltr">
            {data.tracks.map((t) => (
              <div key={t.role_track} className={styles.salaryRow}>
                <div className={styles.salaryMeta}>
                  <span className={styles.salaryTrackName}>{t.role_track}</span>
                  <span className={styles.salaryNums}>
                    <strong>{fmtUsd(t.median_salary_usd)}</strong>{" "}
                    <span className={styles.salaryP75}>/ P75 {fmtUsd(t.p75_salary_usd)}</span>
                  </span>
                </div>
                <div className={styles.salaryTrackBar}>
                  <div
                    className={styles.salaryP75Bar}
                    style={{ width: `${(t.p75_salary_usd / maxTrackSalary) * 100}%` }}
                  />
                  <div
                    className={styles.salaryMedianBar}
                    style={{ width: `${(t.median_salary_usd / maxTrackSalary) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Co-Occurrence Matrix & Track Benchmarks */}
      <section className={styles.grid2}>
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.panelTitle}>
              {isAr ? "أقوى ثنائيات المهارات (Skill Co-Occurrence)" : "Top Skill Co-Occurrence Pairs"}
            </h2>
            <span className={styles.panelSub}>
              Top: {topPair?.skill_a} + {topPair?.skill_b} ({topPair?.lift}x)
            </span>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{isAr ? "ثنائي المهارات" : "Skill Pair"}</th>
                  <th>{isAr ? "التكرار" : "Co-Occurrences"}</th>
                  <th>{isAr ? "معامل Lift" : "Lift"}</th>
                </tr>
              </thead>
              <tbody>
                {data.co_occurrences.slice(0, 8).map((p) => (
                  <tr key={`${p.skill_a}-${p.skill_b}`}>
                    <td>
                      <span className={styles.badge}>{p.skill_a}</span> +{" "}
                      <span className={styles.badge}>{p.skill_b}</span>
                    </td>
                    <td className={styles.mono}>{p.co_occurrences.toLocaleString()}</td>
                    <td>
                      <span className={styles.liftBadge}>{p.lift}x</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <h2 className={styles.panelTitle}>
              {isAr ? "مقارنة المسارات: الحجم والـ Remote" : "Track Benchmarks: Volume & Remote %"}
            </h2>
            <span className={styles.panelSub}>SQL GROUP BY</span>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{isAr ? "المسار" : "Track"}</th>
                  <th>{isAr ? "الوظائف" : "Roles"}</th>
                  <th>Remote %</th>
                  <th>{isAr ? "الوسيط" : "Median"}</th>
                </tr>
              </thead>
              <tbody>
                {data.tracks.map((t) => (
                  <tr key={t.role_track}>
                    <td style={{ fontWeight: 600 }}>{t.role_track}</td>
                    <td className={styles.mono}>{t.total_postings.toLocaleString()}</td>
                    <td className={styles.remotePct}>{t.remote_rate_pct}%</td>
                    <td className={styles.mono}>{fmtUsd(t.median_salary_usd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Live Searchable Verified Postings Explorer */}
      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <div>
            <h2 className={styles.panelTitle}>
              {isAr
                ? "مستكشف الوظائف الموثقة بالرواتب والمهارات"
                : "Verified Tech Postings Explorer (With Salaries)"}
            </h2>
            <span className={styles.panelSub}>
              {isAr
                ? `عرض أعلى ${filteredJobs.length} وظيفة موثقة براتب و 3+ مهارات`
                : `Showing ${filteredJobs.length} postings with verified USD salary & 3+ extracted skills`}
            </span>
          </div>
          <input
            type="search"
            className={styles.searchInput}
            placeholder={
              isAr ? "ابحث بالوظيفة أو الشركة أو المهارة..." : "Filter by title, company, or skill..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{isAr ? "الوظيفة" : "Role"}</th>
                <th>{isAr ? "الشركة" : "Company"}</th>
                <th>{isAr ? "المسار" : "Track"}</th>
                <th>{isAr ? "الراتب (USD)" : "Salary"}</th>
                <th>{isAr ? "النظام" : "Mode"}</th>
                <th>{isAr ? "المهارات" : "Skills"}</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => (
                <tr key={job.job_id}>
                  <td style={{ fontWeight: 600 }}>{job.title}</td>
                  <td>{job.company}</td>
                  <td>
                    <span className={styles.badge}>{job.role_track}</span>
                  </td>
                  <td className={styles.salaryCell}>
                    ${Math.round(job.salary_usd).toLocaleString()}
                  </td>
                  <td>
                    <span
                      className={`${styles.badge} ${
                        job.work_mode === "Remote" ? styles.badgeRemote : ""
                      }`}
                    >
                      {job.work_mode}
                    </span>
                  </td>
                  <td>
                    <div className={styles.skillChips}>
                      {job.skills_list.slice(0, 4).map((s) => (
                        <span key={s} className={styles.badge}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
