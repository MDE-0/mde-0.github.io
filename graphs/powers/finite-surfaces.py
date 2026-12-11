"""Reproduce the three finite-field surface diagrams with Python 3.

Run `python finite-surfaces.py` for the vertex and weighted-arrow tables.
Each vertex is the unpolarised product E_a x E', with E_a on a chosen
descending elliptic 2-isogeny chain and E' of conductor depth b <= a.
An elliptic factor is identified by its j-invariant and the fixed trace.
The branch names printed here are field elements A + B*u with u^2 = d.

Elliptic incidence comes from the classical modular polynomial Phi_2.
Surface targets use the conductor-pair and residual ideal-class description
of products of ordinary elliptic curves. The four geometric multiplicity
cases are those studied by A. Ghitza, D. Gupta and M. Kortge. Over the
displayed field, Frobenius must preserve the lattice of the quotient. For
these 2-isotypic examples this discards precisely the moves above the
2-adic conductor of Z[Frobenius]. No polarisation or basis is marked.
"""

from collections import Counter
from itertools import product
from math import isqrt
import json


def multiply(x, y, p, d):
    a, b = x
    c, e = y
    return ((a*c + d*b*e) % p, (a*e + b*c) % p)


def phi2_neighbours(x, field, p, d):
    """Evaluate the cubic Phi_2(x,Y) at every field element."""
    x2 = multiply(x, x, p, d)
    x3 = multiply(x2, x, p, d)
    coef2 = tuple((-s + 1488*t - 162000*i) % p
                  for i, s, t in zip((1, 0), x2, x))
    coef1 = tuple((1488*s + 40773375*t + 8748000000*i) % p
                  for i, s, t in zip((1, 0), x2, x))
    coef0 = tuple((r - 162000*s + 8748000000*t - 157464000000000*i) % p
                  for i, r, s, t in zip((1, 0), x3, x2, x))
    roots = []
    for y in field:
        value = (1, 0)
        for c in (coef2, coef1, coef0):
            v = multiply(value, y, p, d)
            value = ((v[0]+c[0]) % p, (v[1]+c[1]) % p)
        if value == (0, 0):
            roots.append(y)
    return sorted(roots)


def trace_and_j(p, a, b):
    square_counts = Counter(y*y % p for y in range(p))
    values = [(x**3 + a*x + b) % p for x in range(p)]
    trace = p - sum(square_counts[v] for v in values)
    j = 1728*4*a**3 * pow((4*a**3+27*b*b) % p, -1, p) % p
    return trace, j, values.count(0)


def make_component(p, extension):
    ramified = p == 41
    # Both coefficients specify ordinary, maximal-order curves. Full
    # rational 2-torsion and the Frobenius discriminant confirm maximality.
    if ramified:
        model = next((a, b) for a, b in product(range(p), repeat=2)
                     if (4*a**3+27*b*b) % p
                     and trace_and_j(p, a, b) == (2, 11, 3))
        disc, base_trace, craters = -40, 2, [(11, 0), (39, 0)]
    else:
        model = (1, -1)
        base_trace, j, torsion_roots = trace_and_j(p, *model)
        assert (base_trace, torsion_roots) == (12, 3)
        disc, craters = -11, [(j, 0)]
    assert base_trace**2 - 4*p == 4*disc
    q = p**extension
    trace = base_trace if extension == 1 else base_trace**2-2*p
    conductor = isqrt((trace**2-4*q)//disc)
    assert trace**2-4*q == conductor**2*disc
    depth = (conductor & -conductor).bit_length() - 1
    d = next(i for i in range(2, p) if pow(i, (p-1)//2, p) == p-1)
    field = list(product(range(p), range(p) if extension == 2 else [0]))

    # Enumerate the actual elliptic volcano, including every floor. The
    # class of the second factor extends to its unique elliptic parent.
    levels = [craters]
    children = {}
    parents = {}
    for b in range(depth + 1):
        next_level = []
        for j in levels[b]:
            neighbours = phi2_neighbours(j, field, p, d)
            known = set(craters) if b == 0 else {parents[j]}
            children[j] = [k for k in neighbours if k not in known]
            count = 0 if b == depth else (2 if b or ramified else 3)
            assert len(children[j]) == count
            if ramified and b == 0:
                assert craters[1-craters.index(j)] in neighbours
            if b:
                assert parents[j] in neighbours
            for k in children[j]:
                assert k not in parents
                parents[k] = j
            next_level.extend(children[j])
        if next_level:
            levels.append(next_level)

    chain = [craters[0]]
    for a in range(depth):
        chain.append(children[chain[-1]][0])
    vertices = [(a, b, j) for a in range(depth+1)
                for b in range(a+1) for j in levels[b]]
    index = {v: i for i, v in enumerate(vertices)}
    arrows = []
    for i, (a, b, j) in enumerate(vertices):
        targets = {}
        if a > b:
            targets[a-1, b, j] = 1
            for k in children[j]:
                targets[a, b+1, k] = 2
        if b:
            targets[a, b-1, parents[j]] = 3 if a == b else 2
        elif ramified:
            targets[a, 0, craters[1-craters.index(j)]] = 3 if a == 0 else 2
        if a < depth:
            if a > b:
                weight = 8
            elif a:
                weight = 12
            else:
                weight = 12 if ramified else 15
            targets[a+1, b, j] = weight
        # On each elliptic factor the Frobenius-fixed subspace of E[2]
        # has dimension 2 above the floor and 1 on it. Over F_2 each
        # nonzero fixed point determines exactly one rational kernel.
        fixed_dimension = 4 - int(a == depth) - int(b == depth)
        assert sum(targets.values()) == 2**fixed_dimension - 1
        arrows.extend((i, index[v], n) for v, n in targets.items())
    return dict(field=q, characteristic=p, elliptic_trace=trace, model=model,
                d=d, cm_discriminant=disc, depth=depth, levels=levels,
                first_factor_chain=chain, vertices=vertices, edges=sorted(arrows))


if __name__ == "__main__":
    print(json.dumps([make_component(41, 1), make_component(41, 2),
                      make_component(47, 2)], indent=2))
