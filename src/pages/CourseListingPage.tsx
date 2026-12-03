import React, { useMemo, useState } from 'react';
import { Bookmark, Search, SlidersHorizontal, Star } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { COURSES } from '../data/courses';
import { CourseCategory, CourseLevel } from '../types';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';

const ALL_CATEGORIES: CourseCategory[] = [
  'Manual Testing',
  'Bug Reporting & Jira',
  'API & Postman',
  'Mobile App QA',
  'Test Management',
];

const ALL_LEVELS: CourseLevel[] = ['Beginner', 'Intermediate', 'All Levels'];

export const CourseListingPage: React.FC = () => {
  const { navigate, state, toggleWishlist } = useAcademy();
  const [selectedCategories, setSelectedCategories] = useState<CourseCategory[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<CourseLevel[]>([]);
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest' | 'price-asc'>('popular');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const pageSize = 9;

  const toggleCategory = (cat: CourseCategory) => {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleLevel = (lvl: CourseLevel) => {
    setPage(1);
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
    setPriceFilter('all');
    setMinRating(0);
    setSearchQuery('');
    setSortBy('popular');
    setPage(1);
  };

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = COURSES.filter((course) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(course.category)) {
        return false;
      }
      if (selectedLevels.length > 0 && !selectedLevels.includes(course.level)) {
        return false;
      }
      if (priceFilter === 'free' && course.pricePKR !== 0) return false;
      if (priceFilter === 'paid' && course.pricePKR === 0) return false;
      if (minRating > 0 && course.rating < minRating) return false;
      if (q) {
        const haystack = `${course.title} ${course.shortDesc} ${course.category} ${course.instructor}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-asc') return a.pricePKR - b.pricePKR;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return a.popularityRank - b.popularityRank;
    });
  }, [selectedCategories, selectedLevels, priceFilter, minRating, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedCourses = filteredCourses.slice((safePage - 1) * pageSize, safePage * pageSize);

  const startIdx = filteredCourses.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(filteredCourses.length, safePage * pageSize);

  const filterSidebarContent = (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between pb-3 border-b border-outline">
        <span className="font-title font-bold text-base text-on-surface">Filters</span>
        <button
          type="button"
          onClick={resetFilters}
          className="font-label text-xs font-semibold text-primary hover:underline cursor-pointer"
        >
          Reset all
        </button>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2.5">
        <span className="font-label text-sm font-semibold text-on-surface">Category</span>
        {ALL_CATEGORIES.map((cat) => (
          <label key={cat} className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => toggleCategory(cat)}
              className="rounded border-outline-strong text-primary focus:ring-primary"
            />
            <span>{cat}</span>
          </label>
        ))}
      </div>

      {/* Level */}
      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline">
        <span className="font-label text-sm font-semibold text-on-surface">Level</span>
        {ALL_LEVELS.map((lvl) => (
          <label key={lvl} className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={selectedLevels.includes(lvl)}
              onChange={() => toggleLevel(lvl)}
              className="rounded border-outline-strong text-primary focus:ring-primary"
            />
            <span>{lvl}</span>
          </label>
        ))}
      </div>

      {/* Price */}
      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline">
        <span className="font-label text-sm font-semibold text-on-surface">Price</span>
        {[
          { value: 'all', label: 'All prices' },
          { value: 'free', label: 'Free only' },
          { value: 'paid', label: 'Paid (PKR 2,500 – 4,500)' },
        ].map((opt) => (
          <label key={opt.value} className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer">
            <input
              type="radio"
              name="price-filter"
              checked={priceFilter === opt.value}
              onChange={() => {
                setPriceFilter(opt.value as 'all' | 'free' | 'paid');
                setPage(1);
              }}
              className="border-outline-strong text-primary focus:ring-primary"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      {/* Rating */}
      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline">
        <span className="font-label text-sm font-semibold text-on-surface">Rating</span>
        {[
          { value: 0, label: 'Any rating' },
          { value: 4.5, label: '4.5 & up' },
          { value: 4.0, label: '4.0 & up' },
        ].map((opt) => (
          <label key={opt.value} className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer">
            <input
              type="radio"
              name="rating-filter"
              checked={minRating === opt.value}
              onChange={() => {
                setMinRating(opt.value);
                setPage(1);
              }}
              className="border-outline-strong text-primary focus:ring-primary"
            />
            <span className="flex items-center gap-1">
              {opt.label}
              {opt.value > 0 && (
                <Star className="w-3.5 h-3.5 text-warning fill-warning" aria-hidden="true" />
              )}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-8 py-10 md:py-12">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="font-headline font-bold text-3xl md:text-4xl text-on-surface">
            All QA Courses
          </h1>
          <p className="font-body text-sm md:text-base text-on-surface-muted">
            Browse structured Manual Software Testing courses, hands-on bug reporting labs, and API
            fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Mobile filter toggle */}
          <div className="lg:hidden flex items-center justify-between bg-surface-card border border-outline rounded-lg p-3">
            <span className="text-sm font-medium text-on-surface-muted tabular-nums">
              {filteredCourses.length} courses available
            </span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-outline text-sm font-semibold text-on-surface"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters'}</span>
            </button>
          </div>

          {/* Filter Sidebar */}
          <aside
            className={`lg:col-span-3 bg-surface-card border border-outline rounded-xl p-6 shadow-sm ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            {filterSidebarContent}
          </aside>

          {/* Main Course Catalog */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            {/* Search & Sort Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-surface-card border border-outline rounded-xl p-4 shadow-sm">
              <div className="relative flex-1 flex items-center min-w-[220px]">
                <Search
                  className="w-4 h-4 text-on-surface-muted absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search courses by topic, tool, or skill..."
                  className="w-full pl-9 pr-4 py-2 rounded border border-outline bg-surface text-sm text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="sort-select" className="font-label text-xs font-semibold text-on-surface-muted">
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="rounded border border-outline bg-surface text-sm text-on-surface py-2 pl-3 pr-8 focus:outline-none focus:border-primary"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                </select>
              </div>
            </div>

            {/* Course Cards Grid */}
            {paginatedCourses.length === 0 ? (
              <div className="bg-surface-card border border-outline rounded-xl p-12 text-center flex flex-col items-center gap-3">
                <p className="font-title font-bold text-lg text-on-surface">
                  No courses match your filters
                </p>
                <p className="font-body text-sm text-on-surface-muted max-w-md">
                  Try clearing a category or rating filter to explore all 12 QA Academy courses.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-2 px-5 py-2 rounded bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover cursor-pointer"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {paginatedCourses.map((course) => {
                  const isWishlisted = state.wishlistCourseIds.includes(course.id);
                  const isEnrolled = state.enrolledCourseIds.includes(course.id);

                  return (
                    <article
                      key={course.id}
                      className="bg-surface-card border border-outline rounded-xl overflow-hidden shadow-sm hover:border-primary transition-colors duration-150 flex flex-col h-full group relative"
                    >
                      <button
                        type="button"
                        onClick={() => navigate('course-detail', { courseId: course.id })}
                        className="text-left flex-1 flex flex-col w-full cursor-pointer"
                      >
                        <ImageWithFallback
                          src={course.image}
                          alt={course.title}
                          className="w-full h-40 object-cover border-b border-outline"
                        />
                        <div className="p-4 flex-1 flex flex-col justify-between gap-4 w-full">
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between text-xs text-on-surface-muted">
                              <span className="font-semibold text-primary">{course.level}</span>
                              <span className="tabular-nums font-medium text-on-surface">
                                {course.rating.toFixed(1)} ★
                              </span>
                            </div>
                            <h2 className="font-title font-bold text-base text-on-surface group-hover:text-primary transition-colors">
                              {course.title}
                            </h2>
                            <p className="font-body text-xs leading-relaxed text-on-surface-muted">
                              {course.shortDesc}
                            </p>
                          </div>

                          <div className="flex flex-col gap-2.5 pt-3 border-t border-outline w-full">
                            <div className="flex items-center justify-between text-xs text-on-surface-muted">
                              <span>{course.instructor}</span>
                              <span className="tabular-nums">
                                {course.lessonCount} lessons · {course.totalDuration}
                              </span>
                            </div>

                            <div className="flex items-center justify-between">
                              {course.pricePKR === 0 ? (
                                <span className="px-2.5 py-1 rounded bg-accent-container text-on-accent-container font-label text-xs font-semibold">
                                  Free
                                </span>
                              ) : (
                                <span className="font-title font-bold text-base text-on-surface tabular-nums">
                                  PKR {course.pricePKR.toLocaleString()}
                                </span>
                              )}
                              {isEnrolled && (
                                <span className="text-xs font-semibold text-accent-text">
                                  Enrolled
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(course.id);
                        }}
                        className={`absolute top-2.5 right-2.5 w-8 h-8 rounded bg-surface-card/90 border border-outline flex items-center justify-center transition-colors cursor-pointer ${
                          isWishlisted ? 'text-primary' : 'text-on-surface-muted hover:text-primary'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isWishlisted ? 'fill-primary' : ''}`} />
                      </button>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            <nav
              aria-label="Course catalog pagination"
              className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline"
            >
              <span className="font-body text-xs text-on-surface-muted tabular-nums">
                Showing {startIdx}–{endIdx} of {filteredCourses.length} courses
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3.5 py-2 rounded border border-outline bg-surface-card text-on-surface hover:bg-surface-subtle disabled:bg-surface-subtle disabled:text-on-surface-muted disabled:cursor-not-allowed font-label text-xs font-semibold cursor-pointer"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    aria-current={safePage === pNum ? 'page' : undefined}
                    onClick={() => setPage(pNum)}
                    className={`w-9 h-9 rounded font-label text-xs font-semibold tabular-nums cursor-pointer ${
                      safePage === pNum
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline bg-surface-card text-on-surface hover:bg-surface-subtle'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3.5 py-2 rounded border border-outline bg-surface-card text-on-surface hover:bg-surface-subtle disabled:bg-surface-subtle disabled:text-on-surface-muted disabled:cursor-not-allowed font-label text-xs font-semibold cursor-pointer"
                >
                  Next
                </button>
              </div>
            </nav>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
